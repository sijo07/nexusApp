import React from "react";
import Link from "next/link";

const Index = () => {
  return (
    <>
      <Link href="/payment"></Link>

      <article className="prose container">
        <h1>Payments, Refunds, Return and Cancellation Policy</h1>
        <p>
          We are committed to your rights, and this payment, refunds, return and
          cancellation policy explains how Hoy Super App (“We”, “Us”, hoy super
          app) capture / process / refund payment when someone (“You”, “Your”,
          “User”), uses the Hoy Super App or website.
        </p>
        <h4>Payments</h4>
        <p>
          Payments can be done via app through Payment Gateway provided using
          Debit Card, Net banking, UPI or any other medium provided by Payment
          gateway partner. In case of any issues, you can reach out to us from
          the app itself or email us on care@hoysuperapp.com
        </p>
        <h4>Refunds</h4>
        <p>
          If any refund is due, it will be credited to the same debit card or
          bank account or from where the transaction was initiated as per the
          banking rules. The amount refunded will be paid after taking any
          payment gateway fees or government fees.
        </p>
        <h4>Cancellation</h4>
        <p>
          The cancellation of order should be done within the 3 minutes after
          placing order. Once order placed and 3 minutes got over then
          cancellation is not possible, any amount paid will not be refunded
          after 3 minutes. If you have any questions about our Payments,
          Refunds, Return and Cancellation policy, please contact us by email:
          care@hoysuperapp.com
        </p>
        <p>
          Hoy Super App is a product of Oravco private limited company.
          <br />
          <a href="https://oravco.com/">www.oravco.com</a>
        </p>
      </article>
    </>
  );
};

export default Index;
