const emailTeste = import.meta.env.VITE_EMAIL;
const passwordTeste = import.meta.env.VITE_PASSWORD;

// async function Api(email: string, password: string) {
//   // const token = "jwt-token-de-exemplo";
//   // const loggedUser = { name: "Active Control", email };

//   // if (email === emailTeste && password === passwordTeste) {
//   //   return { loggedUser, token };
//   // } else {
//   //   return console.info("Credencias invalidas.");
//   // }

//   if (email && password) {
//     const payload = { email, id: "1", name: "Active Control" };

//     const token = JSON.stringify(payload);

//     localStorage.setItem("token", token);

//     return { user: payload, token };
//   }

//   throw new Error("Credenciais inválidas.");

//   // return { email, password };
// }

// export async function LoginRequest(email: string, password: string) {
//   try {
//     const request = await Api(email, password);

//     console.log(request);

//     return request;
//   } catch (error) {
//     return console.log(error);
//   }

//   //  // Em produção: faça uma chamada à API de login e receba { token, user }
//   // const token = "jwt-token-de-exemplo";
//   // const loggedUser = { name: "Active Control", email };

//   // if (email === emailTeste && password === passwordTeste) {
//   //   return localStorage.setItem(TOKEN_KEY, token), setUser(loggedUser);
//   // } else {
//   //   return console.info("Credencias invalidas.");
//   // }

//   // try {
//   //     const request = await
//   // }
// }

export async function Api(email: string, password: string) {
  const token = "jwt-token-de-exemplo";
  const loggedUser = { name: "Active", email };

  if (email === emailTeste && password === passwordTeste) {
    return { token, loggedUser };
  } else {
    const messageError = { message: "Credenciais inválidas." };
    throw new Error(messageError.message);
  }

  // if (email && password) {
  //   const payload = { email, id: "1", name: "Active Control" };

  //   const token = JSON.stringify(payload);

  //   localStorage.setItem("token", token);

  //   return { user: payload, token };
  // }

  // return { email, password };
}
