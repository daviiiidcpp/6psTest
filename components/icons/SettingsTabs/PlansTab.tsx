import { use, useState } from "react";
import { Briefcase, User } from "lucide-react";
import { useUserStore } from "@/app/store/UserStore";

const plans = [
  {
    id: "Free",
    name: "Začetnik",
    color: "#00000080",
    price: "0 €",
    features: [
      "Dva 3DGS modela (.ply, .spz, .sog),",
      "En pretvorjen model (.gltf, .glb),",
      "Vse interaktivne komponente",
    ],
  },
  {
    id: "solo",
    name: "Solo",
    price: "6 €",
    color: "#00E266",
    icon: User,
    features: [
      "Do 4 GB datotek ,",
      "Odstranitev logotipa desno spodaj,",
      "Vse interaktivne komponente",
    ],
  },
  {
    id: "poslovni",
    name: "Poslovni",
    price: "20 €",
    color: "#FFC300",
    icon: Briefcase,
    features: [
      "Do 10 GB datotek na osebo,",
      "Organizacija (deljenje in urejanje modelov med osebami v organizaciji),",
      "Odstranitev logotipa ob nalaganju in desno spodaj,",
      "Vse interaktivne komponente",
    ],
  },
];

export default function PlansTab() {
  const [currentPlan, setCurrentPlan] = useState(
    useUserStore.getState().formData.subscription
  );

  const getPlanIndex = (planId: string) => {
    return plans.findIndex((p) => p.id === planId);
  };

  const getButtonText = (planId: string) => {
    const currentIndex = getPlanIndex(currentPlan);
    const planIndex = getPlanIndex(planId);

    if (planId === currentPlan) {
      return "Trenutni plan";
    } else if (planIndex > currentIndex) {
      return "Nadgradi";
    } else {
      return "Nazaduj";
    }
  };

  const getButtonStyle = (planId: string) => {
    const currentIndex = getPlanIndex(currentPlan);
    const planIndex = getPlanIndex(planId);

    if (planId === currentPlan) {
      return "bg-slate-400 text-white cursor-default";
    } else if (planIndex > currentIndex) {
      return "bg-green-500 hover:bg-green-600 text-white";
    } else {
      return "bg-red-500 hover:bg-orange-600 text-white";
    }
  };

  const handlePlanChange = (planId: string) => {
    if (planId !== currentPlan) {
      const selectedPlan = plans.find((p) => p.id === planId);
      if (selectedPlan) {
        setCurrentPlan(planId);
        useUserStore.getState().updateFormData("subscription", planId);
      }
    }
  };
  return (
    <div className="space-y-10 p-4 sm:p-10">
      <div className="flex flex-col items-center">
        <h2 className="text-2xl font-bold mb-8 text-slate-900 self-start">
          Plan
        </h2>

        <div className="w-full flex flex-wrap justify-center gap-6 p-4">
          {plans.map((plan) => {
            return (
              <div
                key={plan.id}
                className={`flex-1 min-w-[280px] max-w-[350px] bg-[#F4F4F4] min-h-[500px] rounded-2xl p-6 flex flex-col 
                         border transition-all duration-300 cursor-pointer hover:scale-[1.03]`}
                style={{
                  borderColor: currentPlan === plan.id ? "#3B82F6" : "#e2e8f0", // Tailwind blue-500 or slate-200
                  boxShadow:
                    currentPlan === plan.id
                      ? "0 0 25px 5px rgba(59,130,246,0.4)" // soft blue glow
                      : "0 0 8px rgba(0,0,0,0.1)",
                }}
              >
                {/* Header */}
                <div className="flex mb-6">
                  {/* Icon on the left, no margin-top */}
                  {plan.icon && (
                    <plan.icon
                      className="w-5 h-5 mr-2"
                      style={{ color: plan.color }}
                    />
                  )}

                  {/* Text column and date at edge */}
                  <div className="flex flex-1 items-center justify-between">
                    <div className="flex flex-col">
                      {/* Plan name */}
                      <h3
                        className="text-xl font-semibold"
                        style={{ color: plan.color }}
                      >
                        {plan.name}
                      </h3>
                    </div>
                    {/* Date, only when selected */}
                    {currentPlan === plan.id && (
                      <div className="text-sm text-slate-500 ml-4 whitespace-nowrap">
                        Poteče: {new Date().toLocaleDateString("sl-SI")}
                      </div>
                    )}
                  </div>
                </div>

                {/* Price */}
                <div className="mb-8 self-center">
                  <div className="flex items-baseline justify-center whitespace-nowrap">
                    <span className="text-4xl font-bold text-[#93C3EFBD] tracking-wide">
                      {plan.price}
                    </span>
                    <span className="text-slate-600 text-sm ml-2">/mesec</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="mb-6 space-y-1 text-slate-900 text-sm leading-relaxed">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}>• {feature}</li>
                  ))}
                </ul>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlanChange(plan.id);
                  }}
                  className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 ${getButtonStyle(
                    plan.id
                  )} self-end mt-auto`}
                  disabled={plan.id === currentPlan}
                >
                  {getButtonText(plan.id)}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
