import React from "react";
import Link from "next/link";


const Index = () => {
  return (
    <>
      <Link href="/vendor"></Link>
      <article className="prose container">
        <h1>Payment, Settlement, Cancellation and Return Policy</h1>
        <ul>
          <li>
            The payment of the item sold will start processing after 24 hours of
            the delivery.
          </li>
          <li>
            Processing will start during the banking hours and will be settled
            during bank working hours.
          </li>
          <li>Settlement will be done through the payment gateway.</li>
          <li>
            Settlement amount will be credited to vendors account after
            deducting any payment gateway charges or any government fees.
          </li>
          <li>
            Payment details are shown in the payment and settlement screen on
            the HOY vendor app.
          </li>
          <li>
            Orders can be cancelled by the customer within the three minutes
            after placing order.
          </li>
          <li>
            If any quality issues are faced by the customer the items should be
            returned as said by the zone coordinator.
          </li>
        </ul>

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
