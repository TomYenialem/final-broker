"use client";

import { useState, useEffect } from "react";
import { useResetPassword } from "@/hooks/useAuth";
import { authApi } from "@/lib/api/auth";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PasswordInput from "@/components/PasswordInput";

export default function ResetPasswordPage() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
  });
  const [isTokenValid, setIsTokenValid] = useState<boolean | null>(null);
  const [isVerifying, setIsVerifying] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  const resetPasswordMutation = useResetPassword();

  useEffect(() => {
    const verifyToken = async () => {
      if (!token) {
        setIsTokenValid(false);
        setIsVerifying(false);
        return;
      }

      try {
        const result = await authApi.verifyResetToken({ token });
        setIsTokenValid(result.valid);
      } catch (error) {
        setIsTokenValid(false);
      } finally {
        setIsVerifying(false);
      }
    };

    verifyToken();
  }, [token]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (formData.newPassword !== formData.confirmPassword) {
      setErrorMessage("Passwords do not match!");
      return;
    }

    if (!token) {
      setErrorMessage("Invalid reset token.");
      return;
    }

    resetPasswordMutation.mutate({
      token,
      newPassword: formData.newPassword,
    });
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
                <h1 className="page-title">Reset Password</h1>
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
                    <li>Reset Password</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* BREADCRUMB AREA END */}

      {/* RESET PASSWORD AREA START */}
      <div className="ltn__login-area pb-110 pt-110">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title-area text-center">
                <h1 className="section-title">Reset Your Password</h1>
                <p>Enter your new password below.</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-6 offset-lg-3">
              <div className="account-login-inner">
                {isVerifying ? (
                  <div className="text-center">
                    <div className="spinner-border text-primary" role="status">
                      <span className="sr-only">Verifying token...</span>
                    </div>
                    <p className="mt-3">Verifying your reset token...</p>
                  </div>
                ) : !isTokenValid ? (
                  <div className="text-center">
                    <div className="alert alert-danger" role="alert">
                      <h4 className="alert-heading">
                        Invalid or Expired Token
                      </h4>
                      <p>
                        The password reset link is invalid or has expired.
                        Please request a new password reset.
                      </p>
                    </div>
                    <div className="btn-wrapper mt-4">
                      <Link
                        href="/auth/forgot-password"
                        className="theme-btn-1 btn btn-block"
                      >
                        REQUEST NEW RESET LINK
                      </Link>
                    </div>
                  </div>
                ) : resetPasswordMutation.isSuccess ? (
                  <div className="text-center">
                    <div className="alert alert-success" role="alert">
                      <h4 className="alert-heading">
                        Password Reset Successful!
                      </h4>
                      <p>
                        Your password has been successfully reset. You can now
                        login with your new password.
                      </p>
                    </div>
                    <div className="btn-wrapper mt-4">
                      <Link
                        href="/auth/login"
                        className="theme-btn-1 btn btn-block"
                      >
                        GO TO LOGIN
                      </Link>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="ltn__form-box contact-form-box"
                  >
                    <PasswordInput
                      name="newPassword"
                      placeholder="New Password* (minimum 8 characters)"
                      value={formData.newPassword}
                      onChange={handleChange}
                      required
                      minLength={8}
                      autoComplete="new-password"
                    />
                    <PasswordInput
                      name="confirmPassword"
                      placeholder="Confirm New Password*"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      required
                      minLength={8}
                      autoComplete="new-password"
                    />
                    {errorMessage && (
                      <div className="alert alert-danger mt-3" role="alert">
                        {errorMessage}
                      </div>
                    )}
                    {resetPasswordMutation.isError && (
                      <div className="alert alert-danger mt-3" role="alert">
                        {resetPasswordMutation.error instanceof Error
                          ? resetPasswordMutation.error.message
                          : "Failed to reset password. Please try again."}
                      </div>
                    )}
                    <div className="btn-wrapper mt-0">
                      <button
                        className="theme-btn-1 btn btn-block"
                        type="submit"
                        disabled={resetPasswordMutation.isPending}
                      >
                        {resetPasswordMutation.isPending
                          ? "RESETTING..."
                          : "RESET PASSWORD"}
                      </button>
                    </div>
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
      {/* RESET PASSWORD AREA END */}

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







