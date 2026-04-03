import { Check, ArrowRight, Zap, Shield, Star } from 'lucide-react';
import { cn } from '../lib/utils';

export default function Pricing() {
  const tiers = [
    {
      name: 'Single Course',
      price: 'Varies',
      description: 'Perfect for learning a specific skill at your own pace.',
      features: [
        'Lifetime access to one course',
        'Certificate of completion',
        'Course resources & downloads',
        'Instructor Q&A access',
        'Mobile & TV access',
      ],
      cta: 'Browse Catalog',
      popular: false,
    },
    {
      name: 'Monthly Pro',
      price: '$29',
      period: '/month',
      description: 'Unlimited access to all courses for serious learners.',
      features: [
        'Access to 500+ courses',
        'Unlimited certificates',
        'Exclusive Pro community',
        'Offline viewing (Mobile)',
        'Early access to new courses',
        'No ads, ever',
      ],
      cta: 'Start Free Trial',
      popular: true,
    },
    {
      name: 'Annual Elite',
      price: '$199',
      period: '/year',
      description: 'The ultimate value for career-focused professionals.',
      features: [
        'Everything in Monthly Pro',
        '2 months free (Save 40%)',
        '1-on-1 mentor session',
        'Priority support',
        'Career coaching resources',
        'Resume review service',
      ],
      cta: 'Get Elite Access',
      popular: false,
    },
  ];

  return (
    <div className="pt-24 sm:pt-32 pb-16 sm:pb-24 bg-gray-50 min-h-screen dark:bg-gray-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-20">
          <h1 className="text-3xl sm:text-4xl lg:text-6xl font-black text-gray-900 tracking-tight mb-4 sm:mb-6 dark:text-white">
            Invest in Your <span className="text-blue-600 dark:text-blue-400">Future</span>.
          </h1>
          <p className="text-sm sm:text-xl text-gray-600 leading-relaxed dark:text-gray-400">
            Choose the plan that fits your learning goals. Whether you want to master a single skill or transform your entire career, we have you covered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {tiers.map((tier) => (
            <div 
              key={tier.name}
              className={cn(
                "relative bg-white rounded-3xl p-8 border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 flex flex-col dark:bg-gray-900",
                tier.popular 
                  ? "border-blue-600 shadow-xl shadow-blue-50 dark:shadow-none dark:border-blue-500" 
                  : "border-gray-100 shadow-sm dark:border-gray-800"
              )}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest dark:bg-blue-500">
                  Most Popular
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-black text-gray-900 mb-2 dark:text-white">{tier.name}</h3>
                <p className="text-sm text-gray-500 leading-relaxed dark:text-gray-400">{tier.description}</p>
              </div>

              <div className="mb-8 flex items-baseline gap-1">
                <span className="text-5xl font-black text-gray-900 dark:text-white">{tier.price}</span>
                {tier.period && <span className="text-gray-500 font-bold dark:text-gray-400">{tier.period}</span>}
              </div>

              <div className="space-y-4 mb-10 flex-grow">
                {tier.features.map((feature) => (
                  <div key={feature} className="flex items-start gap-3">
                    <div className="mt-1 w-5 h-5 bg-blue-50 rounded-full flex items-center justify-center flex-shrink-0 dark:bg-blue-900/30">
                      <Check size={12} className="text-blue-600 dark:text-blue-400" />
                    </div>
                    <span className="text-sm text-gray-700 font-medium dark:text-gray-300">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                className={cn(
                  "w-full py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 group",
                  tier.popular 
                    ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-100 dark:shadow-none dark:bg-blue-500 dark:hover:bg-blue-600" 
                    : "bg-gray-900 text-white hover:bg-gray-800 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-100"
                )}
              >
                {tier.cta}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

        {/* FAQ Preview */}
        <div className="bg-white rounded-3xl p-6 sm:p-12 border border-gray-100 shadow-sm dark:bg-gray-900 dark:border-gray-800">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <h2 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4 sm:mb-6 dark:text-white">Frequently Asked Questions</h2>
              <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8 dark:text-gray-400">Everything you need to know about our pricing and subscriptions.</p>
              <button className="text-blue-600 font-bold flex items-center gap-2 hover:gap-3 transition-all dark:text-blue-400">
                View Full FAQ <ArrowRight size={18} />
              </button>
            </div>
            <div className="space-y-8">
              <div>
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2 dark:text-white">
                  <Zap size={18} className="text-blue-600 dark:text-blue-400" />
                  Can I cancel my subscription anytime?
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed dark:text-gray-400">Yes, you can cancel your subscription at any time from your account settings. You will continue to have access until the end of your billing period.</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2 dark:text-white">
                  <Shield size={18} className="text-blue-600 dark:text-blue-400" />
                  Is there a money-back guarantee?
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed dark:text-gray-400">We offer a 30-day money-back guarantee for all single course purchases. If you're not satisfied, we'll refund your payment, no questions asked.</p>
              </div>
              <div>
                <h4 className="font-bold text-gray-900 mb-2 flex items-center gap-2 dark:text-white">
                  <Star size={18} className="text-blue-600 dark:text-blue-400" />
                  Do I get a certificate for every course?
                </h4>
                <p className="text-sm text-gray-600 leading-relaxed dark:text-gray-400">Absolutely! Every course on SkillForge Academy comes with a verified certificate of completion that you can share on LinkedIn or with employers.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
