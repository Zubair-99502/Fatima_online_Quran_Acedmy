
"use client";

import { useEffect, useState } from "react";
import SiteLayout from "../../components/SiteLayout";

const courses = [
  "Noorani Qaida",
  "Quran Reading (Nazra)",
  "Quran with Tajweed",
  "Hifz-ul-Quran",
  "Basic Islamic Studies",
  "Arabic Language",
  "Not sure – need guidance"
];

const countries = [
  "Pakistan", "United Kingdom", "United States",
  "Canada", "Australia", "United Arab Emirates",
  "Saudi Arabia", "Qatar", "Kuwait", "Oman",
  "Bahrain", "Germany", "France", "Italy",
  "Spain", "Malaysia", "Indonesia", "India",
  "Bangladesh", "Nigeria", "South Africa", "Other"
];

const steps = [
  [
    "We confirm your slot",
    "Our enrollment team will contact you to confirm your free trial date and time."
  ],
  [
    "Meet your teacher",
    "You'll be matched with a teacher based on your course and preferred schedule."
  ],
  [
    "Attend your free class",
    "Join through Zoom or Google Meet and experience your online Quran lesson."
  ],
  [
    "Decide with no pressure",
    "After your trial, choose whether you would like to continue learning."
  ]
];

const guarantees = [
  "No credit card required to request a trial",
  "Personal guidance for your learning goals",
  "Teachers matched to your course preferences",
  "Flexible scheduling options to discuss",
  "Friendly support during enrollment"
];

const initial = {
  fullName: "",
  email: "",
  phone: "",
  whatsapp: "",
  country: "",
  city: "",
  course: "",
  meeting: "Zoom (Recommended)",
  source: "",
  notes: "",
  consent: false
};

function Field({ label, required = false, children }) {
  return (
    <label className="enroll-field">
      <span className="enroll-label">
        {label} {required && <b>*</b>}
      </span>
      {children}
    </label>
  );
}

export default function FreeTrialPage() {
  const [form, setForm] = useState(initial);
  const [currency, setCurrency] = useState("USD");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const queryCourse = new URLSearchParams(
      window.location.search
    ).get("course");

    const aliases = {
      "Quran Reading & Tajweed": "Quran with Tajweed",
      "Quran Recitation": "Quran Reading (Nazra)",
      "Islamic Studies": "Basic Islamic Studies",
      "Hifz": "Hifz-ul-Quran"
    };

    const selected = aliases[queryCourse] || queryCourse;

    if (courses.includes(selected)) {
      setForm(old => ({ ...old, course: selected }));
    }

    const allowed = [
      "USD", "GBP", "CAD", "AED", "AUD", "PKR",
      "EUR", "NGN", "MYR", "SAR", "IDR", "PHP", "INR"
    ];

    const update = value => {
      if (allowed.includes(value)) setCurrency(value);
    };

    try {
      update(localStorage.getItem("fatima-currency"));
    } catch (_) {}

    const onCurrency = event => update(event.detail);

    window.addEventListener(
      "fatima:currency-change",
      onCurrency
    );

    return () => {
      window.removeEventListener(
        "fatima:currency-change",
        onCurrency
      );
    };
  }, []);

  function change(event) {
    const { name, value, checked, type } = event.target;

    setForm(old => ({
      ...old,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  async function submit(event) {
    event.preventDefault();
    setError("");

    if (!form.consent) {
      setError("Please confirm your consent.");
      return;
    }

    setLoading(true);

    const extra = [
      `WhatsApp Number: ${form.whatsapp}`,
      `City: ${form.city}`,
      `Meeting: ${form.meeting}`,
      form.source
        ? `Found us through: ${form.source}`
        : "",
      form.notes
        ? `Other details: ${form.notes}`
        : ""
    ]
      .filter(Boolean)
      .join("\n")
      .slice(0, 1000);

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          parentName: form.fullName.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          country: form.country,
          course: form.course,
          type: "Free Trial",
          learningFor: "",
          frequency: "Not sure",
          teacherPreference: "No preference",
          studentAge: "",
          preferredTime: form.meeting,
          currencyPreference: currency,
          message: extra
        })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.error || "Unable to submit form."
        );
      }

      setSuccess(true);
      setForm(initial);

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <SiteLayout>
      <main className="ref-site enroll-page">

        {/* PAGE HERO */}

        <section className="enroll-hero">
          <span className="enroll-pill">
            FREE TRIAL
          </span>

          <h1>
            Begin Your <em>Free Trial</em>
          </h1>

          <p>
            No credit card required. No commitment.
            Just your first step toward
            <br className="enroll-desktop-break" />
            the Quran.
          </p>
        </section>

        {/* MAIN ENROLLMENT AREA */}

        <section className="enroll-background">
          <div className="enroll-layout">

            {/* LEFT SIDE: ENROLLMENT FORM */}

            <div className="enroll-form-side">
              <h2>Enrollment Form</h2>

              {success ? (
                <div className="enroll-success">
                  <strong>
                    ✓ Inquiry Submitted!
                  </strong>

                  <p>
                    Your free trial request has been received.
                    Our team will contact you with the next steps.
                  </p>

                  <button
                    type="button"
                    className="enroll-submit"
                    onClick={() => setSuccess(false)}
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={submit}
                  className="enroll-form"
                >

                  {/* FULL NAME */}

                  <Field label="Full Name" required>
                    <input
                      className="enroll-input"
                      name="fullName"
                      placeholder="Your full name"
                      value={form.fullName}
                      onChange={change}
                      maxLength={100}
                      autoComplete="name"
                      required
                    />
                  </Field>

                  {/* EMAIL */}

                  <Field label="Email Address" required>
                    <input
                      className="enroll-input"
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      value={form.email}
                      onChange={change}
                      maxLength={150}
                      autoComplete="email"
                      required
                    />
                  </Field>

                  {/* PHONE AND WHATSAPP */}

                  <div className="enroll-pair">
                    <Field label="Phone" required>
                      <input
                        className="enroll-input"
                        type="tel"
                        name="phone"
                        placeholder="+1 234 567 8900"
                        value={form.phone}
                        onChange={change}
                        maxLength={40}
                        required
                      />
                    </Field>

                    <Field label="WhatsApp Number" required>
                      <input
                        className="enroll-input"
                        type="tel"
                        name="whatsapp"
                        placeholder="+44 7000 000000"
                        value={form.whatsapp}
                        onChange={change}
                        maxLength={40}
                        required
                      />
                    </Field>
                  </div>

                  {/* COUNTRY AND CITY */}

                  <div className="enroll-pair">
                    <Field label="Country" required>
                      <select
                        className="enroll-input"
                        name="country"
                        value={form.country}
                        onChange={change}
                        required
                      >
                        <option value="">
                          Select your country...
                        </option>

                        {countries.map(country => (
                          <option
                            value={country}
                            key={country}
                          >
                            {country}
                          </option>
                        ))}
                      </select>
                    </Field>

                    <Field label="City" required>
                      <input
                        className="enroll-input"
                        name="city"
                        placeholder="e.g. London, Karachi, Chicago"
                        value={form.city}
                        onChange={change}
                        maxLength={80}
                        required
                      />
                    </Field>
                  </div>

                  {/* COURSE */}

                  <Field label="Course of Interest" required>
                    <select
                      className="enroll-input"
                      name="course"
                      value={form.course}
                      onChange={change}
                      required
                    >
                      <option value="">
                        Select a course...
                      </option>

                      {courses.map(course => (
                        <option
                          value={course}
                          key={course}
                        >
                          {course}
                        </option>
                      ))}
                    </select>
                  </Field>

                  {/* ZOOM / GOOGLE MEET */}

                  <div className="enroll-meeting">
                    <Field label="Free Trial Meeting (Optional)">
                      <select
                        className="enroll-input"
                        name="meeting"
                        value={form.meeting}
                        onChange={change}
                      >
                        <option>
                          Zoom (Recommended)
                        </option>

                        <option>
                          Google Meet
                        </option>

                        <option>
                          Microsoft Teams
                        </option>

                        <option>
                          No preference
                        </option>
                      </select>
                    </Field>

                    <small>
                      Your tutor will share the meeting link
                      after your trial is confirmed.
                    </small>
                  </div>

                  {/* HOW DID YOU FIND US */}

                  <Field label="How did you find us?">
                    <select
                      className="enroll-input"
                      name="source"
                      value={form.source}
                      onChange={change}
                    >
                      <option value="">
                        Select an option...
                      </option>

                      <option>Google Search</option>
                      <option>Facebook</option>
                      <option>Instagram</option>
                      <option>YouTube</option>
                      <option>Friend or Family</option>
                      <option>Other</option>
                    </select>
                  </Field>

                  {/* ADDITIONAL MESSAGE */}

                  <Field label="Anything else? (Optional)">
                    <textarea
                      className="enroll-input enroll-notes"
                      name="notes"
                      placeholder="Your current level, goals, or questions..."
                      value={form.notes}
                      onChange={change}
                      maxLength={650}
                      rows={3}
                    />
                  </Field>

                  {/* CONSENT */}

                  <label className="enroll-consent">
                    <input
                      type="checkbox"
                      name="consent"
                      checked={form.consent}
                      onChange={change}
                      required
                    />

                    <span>
                      I agree to be contacted about my
                      free trial enrollment.
                    </span>
                  </label>

                  {/* ERROR MESSAGE */}

                  {error && (
                    <div
                      className="enroll-error"
                      role="alert"
                    >
                      {error}
                    </div>
                  )}

                  {/* SUBMIT BUTTON */}

                  <button
                    type="submit"
                    className="enroll-submit"
                    disabled={loading}
                  >
                    {loading
                      ? "Submitting..."
                      : "Confirm Free Trial Enrollment"}
                  </button>

                  <p className="enroll-smallprint">
                    By submitting you agree to be contacted
                    about your free trial. No credit card required.
                  </p>

                </form>
              )}
            </div>

            {/* RIGHT SIDE CARDS */}

            <aside className="enroll-sidebar">

              {/* WHAT HAPPENS NEXT */}

              <div className="enroll-card">
                <h3>What happens next?</h3>

                <div className="enroll-steps">
                  {steps.map(
                    ([title, description], index) => (
                      <div
                        className="enroll-step"
                        key={title}
                      >
                        <span className="enroll-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <div>
                          <strong>{title}</strong>
                          <p>{description}</p>
                        </div>
                      </div>
                    )
                  )}
                </div>
              </div>

              {/* GUARANTEES */}

              <div className="enroll-card">
                <h3>Our Guarantees</h3>

                <ul className="enroll-guarantees">
                  {guarantees.map(item => (
                    <li key={item}>
                      <span>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* TRUST SECTION */}

              <div className="enroll-card enroll-trust">
                <div className="enroll-flags">
                  PK &nbsp; GB &nbsp; US &nbsp; CA &nbsp; AU
                </div>

                <h3>
                  Quran learning for students{" "}
                  <span>around the world</span>
                </h3>

                <p>
                  Online Quran classes for learners in Pakistan,
                  the UK, USA, Canada, Australia and beyond.
                </p>
              </div>

            </aside>
          </div>
        </section>

        {/* COMPLETE PAGE CSS */}

        <style>{`
          .enroll-page {
            background: #0c0b11;
            color: #f5f0e8;
            min-height: 100vh;
          }

          .enroll-page * {
            box-sizing: border-box;
          }

          .enroll-page .enroll-hero {
            text-align: center;
            padding: 32px 16px 44px;
            background: radial-gradient(
              ellipse at 50% 40%,
              #242132 0%,
              #171522 62%,
              #10101a 100%
            );
            border-bottom: 1px solid #27232f;
          }

          .enroll-page .enroll-pill {
            display: inline-block;
            border: 1px solid #574529;
            border-radius: 6px;
            padding: 4px 9px;
            background: #30291d;
            color: #d5b15d;
            font: 700 10px/1.2 Arial;
            letter-spacing: .8px;
          }

          .enroll-page .enroll-hero h1 {
            margin: 18px 0 7px;
            font: 700 clamp(39px, 5vw, 55px)/1.13 Georgia,
              "Times New Roman", serif;
            letter-spacing: -1.6px;
            color: #f8f2e8;
          }

          .enroll-page .enroll-hero h1 em {
            font-style: normal;
            color: #d0a84e;
          }

          .enroll-page .enroll-hero p {
            margin: 0;
            color: #a9a0a8;
            font: 15px/1.55 Arial, sans-serif;
          }

          .enroll-page .enroll-background {
            padding: 60px 0 76px;
            background-color: #0b0a0f;
            background-image: radial-gradient(
              #75623c18 .8px,
              transparent .8px
            );
            background-size: 25px 25px;
          }

          .enroll-page .enroll-layout {
            width: 81%;
            max-width: 1120px;
            margin: 0 auto;
            display: grid;
            grid-template-columns:
              minmax(0, 1fr)
              minmax(0, 1fr);
            align-items: start;
            gap: 42px;
          }

          .enroll-page .enroll-form-side,
          .enroll-page .enroll-sidebar {
            min-width: 0;
          }

          .enroll-page .enroll-form-side h2 {
            font: 700 21px/1.2 Georgia,
              "Times New Roman", serif;
            color: #f9f4ed;
            margin: 3px 0 20px;
          }

          .enroll-page .enroll-form {
            display: flex;
            flex-direction: column;
            gap: 15px;
          }

          .enroll-page .enroll-field {
            display: block;
            min-width: 0;
          }

          .enroll-page .enroll-label {
            display: block;
            color: #f3edf0;
            font: 700 11px/1.3 Arial, sans-serif;
            margin-bottom: 8px;
          }

          .enroll-page .enroll-label b {
            color: #d8b15d;
          }

          .enroll-page .enroll-input {
            width: 100%;
            max-width: 100%;
            height: 36px;
            border-radius: 9px;
            border: 1px solid #413950;
            background: #1c1a2c;
            color: #f5f1f5;
            outline: 0;
            padding: 0 12px;
            font: 12px Arial, sans-serif;
            box-shadow: none;
          }

          .enroll-page .enroll-input::placeholder {
            color: #99929f;
            opacity: 1;
          }

          .enroll-page .enroll-input:focus {
            border-color: #d0ad54;
            box-shadow: 0 0 0 3px #c9a55320;
          }

          .enroll-page select.enroll-input {
            cursor: pointer;
            padding-right: 5px;
          }

          .enroll-page select.enroll-input option {
            background: #211e30;
            color: #fff;
          }

          .enroll-page .enroll-pair {
            display: grid;
            grid-template-columns:
              minmax(0, 1fr)
              minmax(0, 1fr);
            gap: 16px;
          }

          .enroll-page .enroll-meeting {
            border: 1px solid #373142;
            border-radius: 13px;
            background: #171523;
            padding: 17px 15px 13px;
          }

          .enroll-page .enroll-meeting .enroll-input {
            background: #201d30;
          }

          .enroll-page .enroll-meeting small {
            display: block;
            margin-top: 11px;
            color: #aaa2b0;
            font: 10px/1.6 Arial, sans-serif;
          }

          .enroll-page .enroll-notes {
            min-height: 66px;
            height: auto;
            padding: 12px;
            resize: vertical;
            line-height: 1.5;
          }

          .enroll-page .enroll-consent {
            display: flex;
            align-items: center;
            gap: 12px;
            margin: 0 auto;
            padding: 13px 11px;
            min-height: 56px;
            width: 67%;
            border: 1px solid #4c4950;
            background: #232326;
            color: #f0eef0;
            font: 11px/1.45 Arial, sans-serif;
            cursor: pointer;
          }

          .enroll-page .enroll-consent input {
            width: 19px;
            height: 19px;
            flex: 0 0 19px;
            accent-color: #d1a64e;
          }

          .enroll-page .enroll-submit {
            border: 0;
            border-radius: 28px;
            width: 100%;
            min-height: 44px;
            background: linear-gradient(
              100deg,
              #b88935,
              #dfbd61
            );
            color: #17130d;
            font: 700 13px Arial, sans-serif;
            cursor: pointer;
            transition:
              filter .2s,
              transform .2s;
          }

          .enroll-page .enroll-submit:hover {
            filter: brightness(1.08);
            transform: translateY(-1px);
          }

          .enroll-page .enroll-submit:disabled {
            opacity: .6;
            cursor: wait;
          }

          .enroll-page .enroll-smallprint {
            margin: -3px 0 0;
            text-align: center;
            color: #99939b;
            font: 10px/1.6 Arial, sans-serif;
          }

          .enroll-page .enroll-error {
            color: #ffd2d8;
            border: 1px solid #af4e60;
            background: #341d26;
            border-radius: 8px;
            padding: 12px;
            font: 12px/1.5 Arial, sans-serif;
          }

          .enroll-page .enroll-sidebar {
            display: flex;
            flex-direction: column;
            gap: 18px;
          }

          .enroll-page .enroll-card {
            padding: 21px 19px;
            background: #171520;
            border: 1px solid #332d3e;
            border-radius: 13px;
          }

          .enroll-page .enroll-card h3 {
            font: 700 17px/1.25 Georgia,
              "Times New Roman", serif;
            color: #fbf3e8;
            margin: 0 0 18px;
          }

          .enroll-page .enroll-steps {
            display: flex;
            flex-direction: column;
            gap: 18px;
          }

          .enroll-page .enroll-step {
            display: flex;
            gap: 12px;
            align-items: flex-start;
          }

          .enroll-page .enroll-number {
            display: grid;
            place-items: center;
            flex: 0 0 28px;
            width: 28px;
            height: 28px;
            border: 1px solid #5b4a2e;
            border-radius: 50%;
            background: #2b271f;
            color: #d9b65d;
            font: 700 11px Arial, sans-serif;
          }

          .enroll-page .enroll-step strong {
            display: block;
            margin: 1px 0 3px;
            color: #f7f3f1;
            font: 700 11px/1.4 Arial, sans-serif;
          }

          .enroll-page .enroll-step p {
            margin: 0;
            color: #a9a3ab;
            font: 10px/1.5 Arial, sans-serif;
          }

          .enroll-page .enroll-guarantees {
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
            flex-direction: column;
            gap: 11px;
          }

          .enroll-page .enroll-guarantees li {
            display: flex;
            align-items: flex-start;
            gap: 11px;
            color: #a9a2ae;
            font: 11px/1.45 Arial, sans-serif;
          }

          .enroll-page .enroll-guarantees li span {
            color: #cba54d;
            line-height: 1;
          }

          .enroll-page .enroll-trust {
            text-align: center;
            padding: 24px 22px;
          }

          .enroll-page .enroll-flags {
            font: 700 17px Arial, sans-serif;
            color: #f4edf0;
            margin: 0 0 13px;
            letter-spacing: 1px;
          }

          .enroll-page .enroll-trust h3 {
            font: 700 19px/1.2 Georgia,
              "Times New Roman", serif;
            margin: 0 0 10px;
          }

          .enroll-page .enroll-trust h3 span {
            color: #d3af52;
          }

          .enroll-page .enroll-trust p {
            font: 10px/1.6 Arial, sans-serif;
            color: #9e98a1;
            margin: 0;
          }

          .enroll-page .enroll-success {
            padding: 24px 20px;
            background: #191723;
            border: 1px solid #53462d;
            border-radius: 12px;
            color: #f4eddf;
            text-align: center;
          }

          .enroll-page .enroll-success strong {
            display: block;
            font: 700 23px Georgia, serif;
          }

          .enroll-page .enroll-success p {
            color: #b5adbb;
            font: 13px/1.7 Arial, sans-serif;
            margin: 15px 0 22px;
          }

          /* TABLET RESPONSIVE */

          @media (max-width: 820px) {
            .enroll-page .enroll-layout {
              width: min(90%, 560px);
              grid-template-columns: 1fr;
              gap: 36px;
            }

            .enroll-page .enroll-background {
              padding: 45px 0 65px;
            }
          }

          /* MOBILE RESPONSIVE */

          @media (max-width: 480px) {
            .enroll-page .enroll-hero {
              padding: 42px 15px;
            }

            .enroll-page .enroll-hero h1 {
              font-size: 38px;
            }

            .enroll-page .enroll-hero p {
              font-size: 13px;
            }

            .enroll-page .enroll-desktop-break {
              display: none;
            }

            .enroll-page .enroll-layout {
              width: calc(100% - 32px);
            }

            .enroll-page .enroll-pair {
              gap: 12px;
            }

            .enroll-page .enroll-label {
              font-size: 10px;
            }

            .enroll-page .enroll-input {
              font-size: 11px;
              padding: 0 9px;
            }

            .enroll-page .enroll-consent {
              width: 85%;
            }
          }
        `}</style>

      </main>
    </SiteLayout>
  );
}
