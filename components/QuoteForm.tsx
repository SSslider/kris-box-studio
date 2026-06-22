"use client";

import { FormEvent, useEffect, useState } from "react";

export function QuoteForm() {
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!success) return;
    const t = window.setTimeout(() => setSuccess(false), 5000);
    return () => window.clearTimeout(t);
  }, [success]);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const name = form.querySelector<HTMLInputElement>("#name");
    const email = form.querySelector<HTMLInputElement>("#email");
    const product = form.querySelector<HTMLSelectElement>("#product");
    let valid = true;

    [name, email, product].forEach((field) => {
      if (!field?.value.trim()) {
        field!.style.borderColor = "#f87171";
        valid = false;
      } else {
        field!.style.borderColor = "";
      }
    });

    if (!valid) return;
    form.reset();
    setSuccess(true);
  }

  return (
    <form className="quote-form" id="quoteForm" noValidate onSubmit={onSubmit}>
      <div className="quote-form__row">
        <div className="form-group">
          <label htmlFor="name">שם מלא</label>
          <input type="text" id="name" name="name" required placeholder="ישראל ישראלי" />
        </div>
        <div className="form-group">
          <label htmlFor="email">אימייל</label>
          <input type="email" id="email" name="email" required placeholder="name@company.co.il" />
        </div>
      </div>
      <div className="form-group">
        <label htmlFor="product">סוג אריזה</label>
        <select id="product" name="product" required defaultValue="">
          <option value="">בחרו סוג אריזה</option>
          <option value="mailer">קופסת מיילר</option>
          <option value="product">קופסת מוצר</option>
          <option value="shipping">קופסת משלוח</option>
          <option value="econoflex">אקונופלקס</option>
        </select>
      </div>
      <div className="form-group">
        <label htmlFor="message">פרטים נוספים</label>
        <textarea id="message" name="message" rows={3} placeholder="כמות, מידות, דדליין..." />
      </div>
      <button type="submit" className="btn btn--primary btn--lg">שלחו בקשה</button>
      <p className="form-success" hidden={!success}>תודה! נחזור אליכם בהקדם.</p>
    </form>
  );
}
