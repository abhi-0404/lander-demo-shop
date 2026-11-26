export function OneStepSignup() {
  return (
    <form className="signup signup-one">
      <h2>Sign up</h2>
      <input name="email" placeholder="Email" />
      <input name="password" type="password" placeholder="Password" />
      <input name="team" placeholder="Team name" />
      <button type="submit">Create account</button>
    </form>
  );
}
