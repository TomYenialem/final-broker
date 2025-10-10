"use client";

import { useState } from "react";
import { useLogin } from "@/hooks/useAuth";
import Link from "next/link";
import { useRouter } from "next/navigation";
import PasswordInput from "@/components/PasswordInput";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");

  const router = useRouter();
  const loginMutation = useLogin();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ email, password });
  };

  const handleForgotPassword = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to forgot password page
    router.push(
      `/auth/forgot-password?email=${encodeURIComponent(forgotEmail)}`
    );
    setShowForgotModal(false);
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
                <h1 className="page-title">Account</h1>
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
                    <li>Login</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* BREADCRUMB AREA END */}

      {/* LOGIN AREA START */}
      <div className="ltn__login-area pb-65">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="section-title-area text-center">
                <h1 className="section-title">
                  Sign In <br />
                  To Your Account
                </h1>
                <p>Welcome back! Please login to access your account.</p>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-lg-6">
              <div className="account-login-inner">
                <form
                  onSubmit={handleSubmit}
                  className="ltn__form-box contact-form-box"
                >
                  <input
                    type="email"
                    name="email"
                    placeholder="Email*"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                  <PasswordInput
                    name="password"
                    placeholder="Password*"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                  <div className="btn-wrapper mt-0">
                    <button
                      className="theme-btn-1 btn btn-block"
                      type="submit"
                      disabled={loginMutation.isPending}
                    >
                      {loginMutation.isPending ? "SIGNING IN..." : "SIGN IN"}
                    </button>
                  </div>
                  {loginMutation.isError && (
                    <div className="alert alert-danger mt-3" role="alert">
                      {loginMutation.error instanceof Error
                        ? loginMutation.error.message
                        : "Invalid credentials. Please try again."}
                    </div>
                  )}
                  <div className="go-to-btn mt-20">
                    <button
                      type="button"
                      onClick={() => setShowForgotModal(true)}
                      className="btn btn-link p-0"
                      style={{
                        textDecoration: "none",
                        border: "none",
                        background: "none",
                      }}
                    >
                      <small>FORGOTTEN YOUR PASSWORD?</small>
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="account-create text-center pt-50">
                <h4>DON&apos;T HAVE AN ACCOUNT?</h4>
                <p>
                  Add items to your wishlist, get personalized recommendations
                  <br />
                  check out more quickly, track your orders, register
                </p>
                <div className="btn-wrapper">
                  <Link
                    href="/auth/register"
                    className="theme-btn-1 btn black-btn"
                  >
                    CREATE ACCOUNT
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* LOGIN AREA END */}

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

      {/* MODAL AREA START (Forgot Password Modal) */}
      {showForgotModal && (
        <div
          className="ltn__modal-area ltn__add-to-cart-modal-area"
          style={{ display: "block" }}
        >
          <div className="modal fade show" style={{ display: "block" }}>
            <div className="modal-dialog modal-md" role="document">
              <div className="modal-content">
                <div className="modal-header">
                  <button
                    type="button"
                    className="close"
                    onClick={() => setShowForgotModal(false)}
                  >
                    <span aria-hidden="true">&times;</span>
                  </button>
                </div>
                <div className="modal-body">
                  <div className="ltn__quick-view-modal-inner">
                    <div className="modal-product-item">
                      <div className="row">
                        <div className="col-12">
                          <div className="modal-product-info text-center">
                            <h4>FORGET PASSWORD?</h4>
                            <p className="added-cart">
                              Enter your registered email.
                            </p>
                            <form
                              onSubmit={handleForgotPassword}
                              className="ltn__form-box"
                            >
                              <input
                                type="email"
                                name="email"
                                placeholder="Type your registered email*"
                                value={forgotEmail}
                                onChange={(e) => setForgotEmail(e.target.value)}
                                required
                              />
                              <div className="btn-wrapper mt-0">
                                <button
                                  className="theme-btn-1 btn btn-full-width-2"
                                  type="submit"
                                >
                                  Submit
                                </button>
                              </div>
                            </form>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="modal-backdrop fade show"
            onClick={() => setShowForgotModal(false)}
          ></div>
        </div>
      )}
      {/* MODAL AREA END */}
    </>
  );
}







