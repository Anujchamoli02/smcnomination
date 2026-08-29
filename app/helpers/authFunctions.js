import { loginUser } from "../actions/auth";

async function Loginuser(userId, password) {
  const result = await loginUser(userId, password);

  if (result.success) {
    sessionStorage.setItem("userId", result.userId);
    sessionStorage.setItem("isLoggedIn", "true");
  } else {
    alert(result.error || "Login failed");
  }
  return result;
}

function LogoutUser() {
  sessionStorage.removeItem("userId");
  sessionStorage.removeItem("isLoggedIn");
}

export { Loginuser, LogoutUser };
