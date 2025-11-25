import { SignIn } from "@clerk/nextjs";
import { Links } from "@/config/links.config";

export default function Page() {
  return (
    <div className="grid h-screen place-items-center">
      <SignIn
        path={Links.routes.login}
        signUpUrl={Links.routes.signup}
        forceRedirectUrl={Links.routes.home}
      />
    </div>
  );
}
