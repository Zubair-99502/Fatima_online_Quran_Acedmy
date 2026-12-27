
import { NextResponse } from 'next/server';

import { connectDB } from '../../../../lib/db';
import { voiceInstructions } from '../../../../lib/chatKnowledge';
import {
  getVisitor,
  setVisitorCookie,
  validSameOrigin,
  checkChatRate
} from '../../../../lib/chatSession';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const headers = {
  'Cache-Control': 'private, no-store'
};

const err = (message, status) =>
  NextResponse.json(
    { error: message },
    { status, headers }
  );

export async function POST(request) {
  // 1. Security check
  if (
    !request.headers.get('origin') ||
    !validSameOrigin(request)
  ) {
    return err('Invalid origin.', 403);
  }

  // 2. Voice enabled check
  if (process.env.CHAT_VOICE_ENABLED === 'false') {
    return err('Voice is disabled.', 503);
  }

  // 3. API key check
  if (!process.env.OPENAI_API_KEY) {
    return err(
      'Voice is not configured yet. Use text chat.',
      503
    );
  }

  // 4. Validate incoming SDP
  const contentType =
    request.headers.get('content-type') || '';

  if (!/^(application\/sdp|text\/plain)/i.test(contentType)) {
    return err('Expected an SDP offer.', 415);
  }

  const contentLength = Number(
    request.headers.get('content-length') || 0
  );

  if (contentLength > 64000) {
    return err('SDP offer too large.', 413);
  }

  const sdp = await request.text();

  if (sdp.length > 64000 || !sdp.startsWith('v=0')) {
    return err('Invalid SDP offer.', 400);
  }

  // 5. Visitor authentication and rate limit
  let visitor;

  try {
    visitor = getVisitor(request);

    await connectDB();

    const allowed = await checkChatRate(
      request,
      visitor.sessionHash,
      {
        sessionLimit: 2,
        ipLimit: 8
      }
    );

    if (!allowed) {
      return err(
        'Voice session limit reached. Please try later.',
        429
      );
    }
  } catch (e) {
    console.error(
      '[academy-chat] Voice storage/rate limit error:',
      e?.name
    );

    return err(
      'Voice is temporarily unavailable. You can still use text chat.',
      503
    );
  }

  // 6. Prepare OpenAI Realtime session
  const fd = new FormData();

  fd.set('sdp', sdp);

  const session = {
    type: 'realtime',

    model:
      process.env.OPENAI_REALTIME_MODEL ||
      'gpt-realtime-2.1',

    instructions: voiceInstructions(),

    output_modalities: ['audio'],

    audio: {
      input: {
        transcription: {
          model: 'gpt-realtime-whisper'
        },

        turn_detection: {
          type: 'semantic_vad'
        }
      },

      output: {
        voice: 'marin'
      }
    }
  };

  fd.set('session', JSON.stringify(session));

  // 7. Connect to OpenAI
  try {
    const upstream = await fetch(
      'https://api.openai.com/v1/realtime/calls',
      {
        method: 'POST',

        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,

          'OpenAI-Safety-Identifier':
            visitor.sessionHash.slice(0, 64)
        },

        body: fd,

        signal: AbortSignal.timeout(15000),

        cache: 'no-store'
      }
    );

    // 8. Show actual OpenAI error in terminal
    if (!upstream.ok) {
      const errorText = await upstream.text();

      console.error(
        '[academy-chat] Realtime API error:',
        {
          status: upstream.status,
          error: errorText.slice(0, 2000)
        }
      );

      return err(
        `Voice connection failed. OpenAI status: ${upstream.status}. Check server logs.`,
        502
      );
    }

    // 9. Return SDP answer to browser
    const answer = await upstream.text();

    const response = new NextResponse(answer, {
      status: 201,

      headers: {
        ...headers,
        'Content-Type': 'application/sdp'
      }
    });

    return setVisitorCookie(response, visitor);

  } catch (e) {
    console.error(
      '[academy-chat] Realtime connection failed:',
      e?.name
    );

    return err(
      'Voice connection failed. Please use text chat or retry.',
      502
    );
  }
}
