"use client";

import { useState, useEffect } from "react";
import { useForgotPassword } from "@/hooks/useAuth";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ForgotPasswordPage() {
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email");

  const [email, setEmail] = useState(emailParam || "");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const forgotPasswordMutation = useForgotPassword();

  useEffect(() => {
    if (emailParam) {
      setEmail(emailParam);
    }
  }, [emailParam]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    forgotPasswordMutation.mutate(
      { email },
      {
        onSuccess: () => {
          setIsSubmitted(true);
        },
      }
    );
  };

  return (
    <>
      {/* BREADCRUMB AREA START */}
      <div
        className="ltn__breadcrumb-area text-left bg-overlay-white-30 bg-image"
        data-bs-bg="img/bg/14.jpg"
      >
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="ltn__breadcrumb-inner">
                <h1 className="page-title">Forgot Password</h1>
                <div className="ltn__breadcrumb-list">
                  <ul>
                    <li>
                      <Link href="/">
                        <span className="ltn__secondary-color">
                          <i className="flaticon-home-2"></i>
                        </span>{" "}
                        Home
                      </Link>
                    </li>
                    <li>Forgot Password</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* BREADCRUMB AREA END */}

      {/* FORGOT PASSWORD AREA START */}
      <div className="ltn__login-area pb-110 pt-110">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title-area text-center">
                <h1 className="section-title">Forgot Your Password?</h1>
                <p>
                  {isSubmitted
                    ? "Check your email for reset instructions."
                    : "Enter your registered email address and we'll send you instructions to reset your password."}
                </p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-6 offset-lg-3">
              <div className="account-login-inner">
                {isSubmitted ? (
                  <div className="text-center">
                    <div className="alert alert-success" role="alert">
                      <h4 className="alert-heading">Email Sent!</h4>
                      <p>
                        We&apos;ve sent password reset instructions to{" "}
                        <strong>{email}</strong>. Please check your inbox and
                        follow the link to reset your password.
                      </p>
                      <hr />
                      <p className="mb-0">
                        Didn&apos;t receive the email? Check your spam folder or
                        try again.
                      </p>
                    </div>
                    <div className="btn-wrapper mt-4">
                      <Link
                        href="/auth/login"
                        className="theme-btn-1 btn btn-block"
                      >
                        BACK TO LOGIN
                      </Link>
                    </div>
                    <div className="go-to-btn mt-20">
                      <button
                        onClick={() => setIsSubmitted(false)}
                        className="btn btn-link"
                        style={{ textDecoration: "none" }}
                      >
                        <small>RESEND EMAIL</small>
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="ltn__form-box contact-form-box"
                  >
                    <input
                      type="email"
                      name="email"
                      placeholder="Enter your registered email*"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <div className="btn-wrapper mt-0">
                      <button
                        className="theme-btn-1 btn btn-block"
                        type="submit"
                        disabled={forgotPasswordMutation.isPending}
                      >
                        {forgotPasswordMutation.isPending
                          ? "SENDING..."
                          : "SEND RESET LINK"}
                      </button>
                    </div>
                    {forgotPasswordMutation.isError && (
                      <div className="alert alert-danger mt-3" role="alert">
                        {forgotPasswordMutation.error instanceof Error
                          ? forgotPasswordMutation.error.message
                          : "Failed to send reset email. Please try again."}
                      </div>
                    )}
                    <div className="go-to-btn mt-20 text-center">
                      <Link href="/auth/login">
                        <small>BACK TO LOGIN</small>
                      </Link>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* FORGOT PASSWORD AREA END */}

      {/* CALL TO ACTION START */}
      <div className="ltn__call-to-action-area call-to-action-6 before-bg-bottom">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="call-to-action-inner call-to-action-inner-6 ltn__secondary-bg position-relative text-center---">
                <div className="coll-to-info text-color-white">
                  <h1>Looking for a dream home?</h1>
                  <p>We can help you realize your dream of a new home</p>
                </div>
                <div className="btn-wrapper">
                  <Link className="btn btn-effect-3 btn-white" href="/contact">
                    Explore Properties <i className="icon-next"></i>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* CALL TO ACTION END */}
    </>
  );
}
