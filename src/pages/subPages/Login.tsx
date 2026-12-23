import TopNav from "@/components/layout/TopNav";
import { Button, buttonVariants } from "@/components/ui/button";
import { CaretLeftIcon } from "@phosphor-icons/react";
import InputField from "@/components/form/InputField";
import PhoneField from "@/components/form/PhoneField";
import { useState } from "react";
import { Link } from "react-router";
import LoadingOverlay from "@/components/layout/LoadingOverlay";
import useLoadingNavigate from "@/hooks/useLoadingNavigate";
//
export default function Login() {
  const [phoneNum, setPhoneNum] = useState("");
  const [countryCode, setcountryCode] = useState("+886");

  const [passwordTxt, setPasswordTxt] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const handlePasswordInvalid = (e: React.InvalidEvent<HTMLInputElement>) => {
    e.preventDefault();
    const validity = e.currentTarget.validity;
    // - 錯誤回饋訊息
    if (validity.valueMissing) {
      setPasswordError("請輸入密碼");
    } else if (validity.tooShort) {
      setPasswordError("密碼應有 6~12 字");
    } else if (validity.tooLong) {
      setPasswordError("密碼應有 6~12 字");
    }
  };
  //- loading邏輯
  const { isLoading, navigateWithLoading } = useLoadingNavigate();
  const handleLogin = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLoading) return;
    navigateWithLoading("/profile", 2000);
  };
  return (
    <>
      {isLoading && <LoadingOverlay />}
      <div
        className="page-bg bg-gradient-brand 
    container demo-padding px-4 
    flex flex-col gap-6"
      >
        <TopNav
          left={
            <Link
              to="/wellcome"
              aria-label="回上一頁"
              className={buttonVariants({ variant: "icon", size: "icon" })}
            >
              <CaretLeftIcon aria-hidden="true" className="size-6" />
            </Link>
          }
        />
        <main className="flex-1 flex flex-col">
          <div className="text-center mb-6">
            <h1 className="h5 mb-2">使用手機號碼登入</h1>
            <p className="text2">請輸入您的登入資料</p>
          </div>
          <form
            id="login-form"
            onSubmit={handleLogin}
            className="flex flex-col gap-6 items-center"
          >
            <PhoneField
              id="phone"
              phone={phoneNum}
              onPhoneChange={setPhoneNum}
              countryCode={countryCode}
              onCountryCodeChange={setcountryCode}
            />
            <InputField
              id="password"
              type="password"
              placeholder="請輸入密碼（6~12 字）"
              value={passwordTxt}
              error={passwordError}
              minLength={6}
              maxLength={12}
              onInvalid={handlePasswordInvalid}
              onChange={(e) => {
                setPasswordTxt(e.target.value);
                if (e.currentTarget.validity.valid) {
                  setPasswordError("");
                }
              }}
            />
          </form>
          <Button
            form="login-form"
            type="submit"
            disabled={!phoneNum || !passwordTxt}
            className="mt-auto"
          >
            繼續
          </Button>
        </main>
      </div>
    </>
  );
}
