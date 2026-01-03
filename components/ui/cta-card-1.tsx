import React from "react";
import { Annoyed, Check } from "lucide-react";

interface CTACardProps {
  title?: string;
  description?: string;
  lists?: string[];
  buttonText?: string;
  buttonUrl?: string;
  badge?: string;
  showBadge?: boolean;
  icon?: React.ReactNode;
}

const CTACard: React.FC<CTACardProps> = ({
  title = "This is supposed to be a cool title",
  description = "Your description goes here but idk what to write so im gonna continue with this to just take up some of the space on here",
  badge = "New",
  showBadge = false,
  lists = ["99.9% Accuracy Rate", "Multi-format Support"],
  icon = <Annoyed className="w-6 h-6 text-white" />,
}) => {
  const variantStyles = {
    light: {
      container: "bg-white border border-gray-100",
      badge: "text-primary bg-primary",
      iconContainer: "bg-primary",
      text: "text-gray-900",
      button: "bg-primary hover:bg-indigo-700 text-white",
      description: "text-gray-600",
      lists: ["text-gray-600"]
    },
  };

  const variantStyle = variantStyles.light;

  return (
    <div
      className={`max-w-md mx-auto rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden ${variantStyle.container}`}
    >
      <div className="px-6 py-8">
        {showBadge && (
          <span
            className={`inline-block mb-4 px-3 py-1 text-xs font-semibold rounded-full ${variantStyle.badge}`}
          >
            {badge}
          </span>
        )}

        <div className="flex items-center mb-4">
          <div className={`p-2 rounded-lg mr-3 ${variantStyle.iconContainer}`}>
            {icon}
          </div>
        </div>

        <h2
          className={`text-2xl font-bold mb-3 leading-tight ${variantStyle.text}`}
        >
          {title}
        </h2>
        <p className={`mb-6 leading-relaxed ${variantStyle.description}`}>
          {description}
        </p>
        {lists.map((list:string, i)=> <p key={i} className={`mb-1 font-medium leading-relaxed ${variantStyle.lists}`}>
          <span className="flex gap-2 items-center"><Check className="text-green-800"/>{list}</span>
        </p>)}
      </div>
    </div>
  );
};

export default CTACard;
