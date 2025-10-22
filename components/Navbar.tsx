


// "use client";

// import Link from "next/link";
// import {
//   SignUpButton,
//   SignedOut,
//   SignedIn,
//   UserButton,
// } from "@clerk/nextjs";
// import { Button } from "@/components/ui/button";

// export default function Navbar() {
//   return (
//     <nav className="flex justify-between items-center h-16 px-6 border-b bg-white/80 backdrop-blur-sm">
// {/* Brand Logo + Title */}
//       <div className="flex items-center gap-3 mb-6">
//         <Image
//           src="/rovert.jpg"
//           alt="Rovert Logo"
//           width={36}
//           height={36}
//           className="rounded-md"
//         />
//         {/* Show brand name on all screen sizes inside mobile sidebar */}
//         <h1 className="text-xm font-bold text-gray-900 dark:text-white truncate">
//           Rovert Logistics
//         </h1>
//       </div>
      

//       {/* Right Section */}
//       <div className="flex items-center gap-3">
//         {/* Signed out view */}
//         <SignedOut>
//           <SignUpButton mode="modal">
//             <Button variant="default">Sign In</Button>
//           </SignUpButton>
//         </SignedOut>

//         {/* Signed in view */}
//         <SignedIn>
          

//           {/* User avatar */}
//           <UserButton afterSignOutUrl="/" />
//         </SignedIn>
//       </div>
//     </nav>
//   );
// }






"use client";

import Image from "next/image";
import Link from "next/link";
import {
  SignUpButton,
  SignedOut,
  SignedIn,
  UserButton,
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center h-16 px-6 border-b bg-white/80 backdrop-blur-sm">
      {/* Brand Logo + Title */}
      <div className="flex items-center gap-3">
        <Image
          src="/rovert.jpg"
          alt="Rovert Logo"
          width={36}
          height={36}
          className="rounded-md"
        />
        <h1 className="text-sm md:text-base font-bold text-gray-900 dark:text-white truncate">
          Rovert Logistics
        </h1>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Signed out view */}
        <SignedOut>
          <SignUpButton mode="modal">
            <Button variant="default">Sign In</Button>
          </SignUpButton>
        </SignedOut>

        {/* Signed in view */}
        <SignedIn>
          {/* User avatar */}
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </nav>
  );
}
