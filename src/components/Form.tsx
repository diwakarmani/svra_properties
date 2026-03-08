import Image from "next/image";

export default function StepCard() {
  return (
    <div className="relative max-w-md mx-auto">
      
      {/* Number Badge */}
      <div className="absolute -top-5 -left-5 w-12 h-12 bg-teal-700 text-white 
                      flex items-center justify-center rounded-full 
                      text-xl font-semibold shadow-md">
        1
      </div>

      {/* Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
        
        {/* Image */}
        <div className="rounded-xl overflow-hidden mb-6">
          <Image
            src="/images/create-account.png" // put your image in public/images
            alt="Create Account"
            width={500}
            height={300}
            className="w-full h-auto object-cover"
          />
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold text-black mb-4">
          Create Your Account
        </h2>

        {/* Description */}
        <p className="text-gray-600 leading-relaxed">
          Sign up in minutes to unlock powerful property tax and expense 
          management tools. Choose your role: Owner, Manager, or Investor.
        </p>

      </div>
    </div>
  );
}
