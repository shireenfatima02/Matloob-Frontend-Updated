export const registrationMessages = {
  accountVerificationComplete: ["Verification complete", "اكتمل التحقق"],
  accountProfileNext: [
    "Your email and mobile number are verified. Next, complete your profile to finish registration.",
    "تم التحقق من بريدك الإلكتروني ورقم جوالك. أكمل ملفك الشخصي في الخطوة التالية لإتمام التسجيل.",
  ],
  locationLoadError: [
    "Could not load options. Please try again.",
    "تعذر تحميل الخيارات. يرجى المحاولة مجدداً.",
  ],
  locationEmpty: ["No options available", "لا توجد خيارات متاحة"],
  chooseResidenceFirst: [
    "Select your country of residence first",
    "اختر بلد الإقامة أولاً",
  ],
  chooseRegionFirst: ["Select your region first", "اختر المنطقة أولاً"],
  browsePages: ["Browse pages", "تصفح الصفحات"],
  browsePendingPages: [
    "Browse pages awaiting API integration in a new tab",
    "تصفح الصفحات التي لم تربط بالخادم بعد في تبويب جديد",
  ],
  passwordLength: [
    "Use between {min} and {max} characters.",
    "استخدم من {min} إلى {max} حرفاً.",
  ],
  working: ["Please wait…", "يرجى الانتظار…"],
  tryAgain: ["Try again", "حاول مرة أخرى"],
  requestEmailCode: ["Send email code", "إرسال رمز البريد الإلكتروني"],
  emailCodeSent: [
    "Enter the code sent to your email.",
    "أدخل الرمز المرسل إلى بريدك الإلكتروني.",
  ],
  accountApiError: [
    "We couldn't complete that request. Please try again.",
    "تعذر إكمال الطلب. يرجى المحاولة مرة أخرى.",
  ],
  accountNetworkError: [
    "Cannot connect to the server. Check your connection and try again.",
    "تعذر الاتصال بالخادم. تحقق من اتصالك وحاول مرة أخرى.",
  ],
  accountConfigurationError: [
    "Registration is temporarily unavailable. Please try again later.",
    "التسجيل غير متاح مؤقتاً. يرجى المحاولة لاحقاً.",
  ],
  accountConflictError: [
    "These contact details are already in use. Check them or sign in to your existing account.",
    "بيانات الاتصال هذه مستخدمة بالفعل. تحقق منها أو سجل الدخول إلى حسابك الحالي.",
  ],
  accountInvalidCode: [
    "The code is incorrect or no longer valid. Please check it and try again.",
    "الرمز غير صحيح أو لم يعد صالحاً. يرجى التحقق منه والمحاولة مرة أخرى.",
  ],
  accountExpiredCode: [
    "The code has expired. Request a new code.",
    "انتهت صلاحية الرمز. اطلب رمزاً جديداً.",
  ],
  accountRateLimited: [
    "Too many attempts. Please wait before trying again.",
    "محاولات كثيرة. يرجى الانتظار قبل المحاولة مرة أخرى.",
  ],
  accountSessionExpired: [
    "Your session has ended. Sign in to continue with your saved account.",
    "انتهت جلستك. سجل الدخول للمتابعة بحسابك المحفوظ.",
  ],
  phoneRequiredByServer: [
    "Email verification is temporarily unavailable. Your account is saved; please try again later.",
    "التحقق من البريد الإلكتروني غير متاح مؤقتاً. تم حفظ حسابك؛ يرجى المحاولة لاحقاً.",
  ],
  contactSaveUncertain: [
    "We couldn't confirm the update. Check the saved contact below before retrying.",
    "تعذر تأكيد التحديث. تحقق من بيانات الاتصال المحفوظة أدناه قبل إعادة المحاولة.",
  ],
  saveMobile: ["Save mobile number", "حفظ رقم الجوال"],
  phoneTestingNote: [
    "Use 123456 for phone verification. SMS is not available yet.",
    "استخدم 123456 للتحقق من الجوال. الرسائل النصية غير متاحة بعد.",
  ],
  phoneResendUnavailable: [
    "Resend code is unavailable until SMS is enabled.",
    "إعادة إرسال الرمز غير متاحة حتى تفعيل الرسائل النصية.",
  ],
  accountHandoff: [
    "Your contact details are verified. Your account is ready.",
    "تم التحقق من بيانات الاتصال الخاصة بك. حسابك جاهز.",
  ],
  profileSetupSoon: [
    "Your profile setup will be available here soon.",
    "ستتمكن قريباً من إعداد ملفك الشخصي هنا.",
  ],
  featureNotAvailable: [
    "This option is not available yet.",
    "هذا الخيار غير متاح بعد.",
  ],
  finishAccountSetup: ["Finish account setup", "إكمال إعداد الحساب"],
  registrationHelpLive: [
    "Use your own email address and mobile number. Verify each contact before continuing. Your progress is saved to your account.",
    "استخدم بريدك الإلكتروني ورقم جوالك. تحقق من كل وسيلة اتصال قبل المتابعة. يُحفظ تقدمك في حسابك.",
  ],
  savedContact: ["Saved contact details", "بيانات الاتصال المحفوظة"],
  reloadAccount: ["Check account status", "التحقق من حالة الحساب"],
} as const;
