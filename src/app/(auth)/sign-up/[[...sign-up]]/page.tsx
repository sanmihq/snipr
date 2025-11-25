import { SignUp } from "@clerk/nextjs";
import { Links } from "@/config/links.config";

export default function Page() {
  return (
    <div className="grid h-screen place-items-center">
      <SignUp
        path={Links.routes.signup}
        signInUrl={Links.routes.login}
        forceRedirectUrl={Links.routes.home}
      />
    </div>
  );
}
