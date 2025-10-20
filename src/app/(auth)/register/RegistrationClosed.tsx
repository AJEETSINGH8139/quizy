import Link from "next/link";
import React from "react";

const RegistrationClosed = () => {
  return (
    <div className="registration-closed-container">
      <div className="registration-closed-card">
        <p className="registration-closed-text">
          Registrations for League of Logic are now closed. We'll be sending
          test details to your registered email ID soon, so keep an eye on your
          inbox - and don't forget to check your spam or junk folders!
        </p>
        <p className="registration-closed-text">
          If you're still keen to register or have questions, drop a mail to {" "}
          <Link href={"mailto:competition@ei.study"}>competition@ei.study</Link>
          . We'll get back to you!
        </p>
      </div>
    </div>
  );
};

export default RegistrationClosed;
