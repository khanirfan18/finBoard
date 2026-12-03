// Finny is only available to signed-in users.
export function isFinnyAuthorized(user) {
  return Boolean(user);
}

export function shouldShowFinny(user) {
  return isFinnyAuthorized(user);
}
