import React from 'react'

const page = () => {
  return (
    <div>page</div>
  )
}

export default page


// 'use client';
// import { useState } from 'react';
// import SignInForm from '../_component/LogIn'; 
// import SignUpForm from '../_component/Signup'; // Adjust your path accordingly

// export default function AuthPage() {
//   const [isSignIn, setIsSignIn] = useState(false);

//   return (
//     <div className="flex flex-col items-center justify-center bg-gray-50">
//       {/* 1. Conditional Rendering based on state */}
//       {isSignIn ? <SignInForm /> : <SignUpForm />}

//       {/* 2. The Toggle Switch */}
//       <div className="mt-6 text-center">
//         <p className="text-sm text-gray-600">
//           {isSignIn ? "Don't have an account? " : "Already have an account? "}
//           <button
//             onClick={() => setIsSignIn(!isSignIn)}
//             className="font-medium text-indigo-600 hover:text-indigo-500 focus:outline-none"
//           >
//             {isSignIn ? 'Sign up' : 'Sign in'}
//           </button>
//         </p>
//       </div>
//     </div>
//   );
// }