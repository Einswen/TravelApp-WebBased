const AUTH_STORAGE_KEY = "tripgo-auth-session";
const LANGUAGE_STORAGE_KEY = "tripgo-language";
const DESIGN_VERSION_STORAGE_KEY = "tripgo-design-version";

const translations = {
  en: {
    locale: "en-US",
    appTitle: "TripGo Mobile",
    page: {
      homeTitle: "Home",
      homeSubtitle: "Search destinations, browse ideas, and save the places you want before you plan the trip.",
      browseTitle: "Destination Browsing",
      tripsTitle: "Trips",
      tripsSubtitle: "Create your travel plan and arrange activities by date and time.",
      createPlanTitle: "Create Plan",
      itineraryTitle: "My Itinerary",
      itineraryNote: "Sorted by time",
      notificationsTitle: "Notifications",
      notificationsSubtitle: "Reminders, saved updates, and itinerary events all show up here.",
      createReminderTitle: "Create Reminder",
      notificationCenterTitle: "Notification Center",
      notificationCenterNote: "Latest first",
      profileTitle: "My",
      profileSubtitle: "Manage saved places, budgets, and account status.",
      accountLoginTitle: "Account Login",
      savedSpotsTitle: "Saved Places",
      savedSpotsNote: "Attraction Bookmarking",
      budgetTitle: "Budget Calculator",
      budgetTotalTitle: "Estimated Total",
      budgetPerPersonTitle: "Per Person",
      agentPageTitle: "AI Agent",
      agentPageSubtitle: "Review your trip, budget, and reminders to offer smarter travel suggestions.",
      agentRecognitionTitle: "Trip Recognition",
      agentSuggestionsTitle: "AI Suggestions",
      agentSuggestionsNote: "Updates from current trip data",
      agentActionsTitle: "Quick Actions",
      agentActionsNote: "One-tap shortcuts",
      agentChatTitle: "AI Chat",
      agentChatNote: "Ask follow-up questions"
    },
    aria: {
      overview: "Overview",
      bottomNav: "Bottom Navigation",
      language: "Language"
    },
    tabs: {
      home: "Home",
      trips: "Trips",
      notifications: "Alerts",
      profile: "My"
    },
    metrics: {
      seasonal: "Seasonal Picks",
      saved: "Saved",
      plans: "Plans"
    },
    labels: {
      destination: "Destination",
      date: "Date",
      time: "Time",
      activity: "Activity",
      notes: "Notes",
      reminderTitle: "Reminder Title",
      reminderType: "Reminder Type",
      travelers: "Travelers",
      days: "Days",
      transport: "Transport",
      hotel: "Hotel / Night",
      food: "Food / Day",
      activities: "Activities",
      misc: "Other Costs",
      destinationCount: "Destinations",
      nextDeparture: "Next Departure",
      perPerson: "Per Person",
      reminders: "Reminders",
      account: "Account",
      password: "Password"
    },
    placeholders: {
      search: "Search cities, styles, or attractions",
      activity: "e.g. Sunset dinner by the beach",
      note: "Transport, booking number, travel companions",
      reminderTitle: "e.g. Confirm hotel check-in",
      chat: "e.g. Is this itinerary too packed?",
      account: "Phone number or username",
      password: "Enter password"
    },
    buttons: {
      addPlan: "Add to Trip",
      smartPlan: "Add Suggested Plan",
      addReminder: "Add Reminder",
      sampleReminder: "Generate Sample",
      login: "Sign In",
      logout: "Log Out",
      addToPlan: "Add to Trip",
      saved: "Saved",
      save: "Save",
      delete: "Delete",
      useForPlan: "Plan This",
      removeSaved: "Remove",
      send: "Send",
      agentPlan: "Add More Plans",
      agentNotify: "Generate Departure Reminder"
    },
    notifyTypes: {
      prep: "Departure Prep",
      booking: "Booking Check",
      itinerary: "Itinerary Event",
      budget: "Budget Review",
      saved: "Saved Update"
    },
    filters: {
      all: "All",
      island: "Island",
      culture: "Culture",
      city: "City",
      nature: "Nature"
    },
    status: {
      loggedIn: "Logged in",
      loggedOut: "Logged out",
      noTrip: "No trip yet",
      latestFirst: "Latest first",
      analyzed: "Analyzed",
      sortedByTime: "Sorted by time"
    },
    summary: {
      destination: "Destinations",
      nextDeparture: "Next Departure",
      perPersonBudget: "Per Person",
      reminders: "Reminders",
      notScheduled: "Not scheduled"
    },
    counts: {
      results: "{count} results",
      items: "{count} items",
      plansRecognized: "{count} plans recognized"
    },
    auth: {
      panelTitle: "Account Login",
      loginSuccess: "Signed in",
      logoutSuccess: "Signed out",
      missingFields: "Please enter both account and password",
      shortPassword: "Password must be at least 4 characters"
    },
    empty: {
      destinations: "No destinations match your search. Try a different keyword.",
      itinerary: "No itinerary yet. Add your first item in the form above.",
      bookmarks: "Nothing saved yet. Tap Save on the home screen to keep a destination here.",
      notifications: "No notifications yet. Add a reminder to get started."
    },
    budget: {
      transport: "Transport",
      hotel: "Hotel",
      food: "Food",
      activities: "Tickets & Activities",
      misc: "Other Costs"
    },
    prompts: {
      carryDestination: "Destination copied into your plan",
      planAdded: "Trip item added",
      planDeleted: "Trip item deleted",
      reminderAdded: "Reminder added",
      reminderDeleted: "Notification deleted",
      savedAdded: "Saved to favorites",
      savedRemoved: "Removed from favorites",
      sampleReminder: "Sample reminder created",
      goCompletePlan: "Add a few more trip items",
      agentReminderAdded: "AI added a departure reminder"
    },
    notifications: {
      passportCheck: "Check passport and visa documents",
      savedDestination: "Saved {destination}",
      itineraryEntry: "{destination} · {activity}",
      transferCheck: "Confirm airport transfer",
      finalCheck: "Final check for documents and bookings"
    },
    agent: {
      readingTitle: "Reading your travel plan",
      readingSubtitle: "Suggestions will be generated from your current data.",
      recognizedTitle: "Your core trip has been recognized",
      recognizedSubtitle: "Your next key plan is {destination} · {time}.",
      noTripTitle: "No actionable trip detected yet",
      noTripSubtitle: "Add your first trip item in the Trips tab and I will give sharper suggestions.",
      levelWarn: "Handle first",
      levelGood: "Looking good",
      levelNormal: "Worth checking",
      greetingWithTrip: "I can see your next plan is {destination} · {time}, and your current per-person budget is about {budget}. Ask me about pacing, budget, reminders, or destination tradeoffs.",
      greetingNoTrip: "I do not have enough trip data yet. Add one itinerary item first, then ask me about pace, budget, or reminders.",
      summaryNoTrip: "Not scheduled",
      insightNoTripTitle: "Add one core trip item first",
      insightNoTripBody: "There is no itinerary yet. Start with one date, one destination, and one must-do activity so I can judge rhythm and readiness.",
      insightSoonTitle: "Departure is very close",
      insightSoonBody: "Your next trip item is less than 3 days away. Prioritize passport checks, hotel confirmations, and departure transport.",
      insightPrepTitle: "You are entering prep mode",
      insightPrepBody: "Your next trip is getting close. It is a good time to confirm transfers, hotel check-in timing, and any activities that need advance booking.",
      insightSparseTitle: "Your itinerary is still sparse",
      insightSparseBody: "There is only 1 itinerary item right now. Add arrival transport, hotel check-in, or an evening plan to make the day feel complete.",
      insightThinDaysTitle: "Some days are lightly planned",
      insightThinDaysBody: "{count} day(s) have one or fewer items. Add a meal, transfer, or backup activity so the trip feels steadier.",
      insightTransferTitle: "Leave buffer for destination changes",
      insightTransferBody: "Your trip spans {count} destinations. Keep at least half a day of buffer on transfer days so movement does not squeeze the experience.",
      insightEarlyTitle: "You have an early start",
      insightEarlyBody: "I spotted one or more plans before 08:00. Confirm alarms, breakfast, and transport the night before.",
      insightBudgetHighTitle: "Per-person budget is on the high side",
      insightBudgetHighBody: "Your current per-person budget is about {budget}. If you want to trim it, hotel and activity spending usually offer the biggest savings.",
      insightBudgetClearTitle: "Your budget structure is clear",
      insightBudgetClearBody: "Transport, hotel, food, and activity costs are already mapped. Per person, that is about {budget}, which is a solid base for detail planning.",
      insightNoReminderTitle: "Your reminder system is empty",
      insightNoReminderBody: "Add at least one departure reminder and one hotel or booking reminder so the trip is less likely to slip through the cracks.",
      insightFewReminderTitle: "You could use more reminders",
      insightFewReminderBody: "You do not have many reminders yet. Add a 48-hour pre-departure check and one confirmation reminder for the most important activity.",
      insightSavedMoreTitle: "You have more saved places than planned ones",
      insightSavedMoreBody: "You have saved {count} places, but fewer are in your actual itinerary. Turn your top 1 or 2 picks into scheduled plans first.",
      insightHealthyTitle: "Your trip looks healthy so far",
      insightHealthyBody: "I do not see major gaps right now. You can keep refining images, bookings, and backup activities from here.",
      chatAgent: "AI Agent",
      chatUser: "You",
      replyNoTrip: "There is no itinerary to analyze yet. Add a destination, date, and one core activity first, and I can judge pace, budget, and reminders.",
      replyBudgetHigh: "Right now the per-person budget is about {budget}, which is on the high side. Hotel and activities are usually the best places to trim first.",
      replyBudgetOkay: "Your current per-person budget is about {budget}, which looks manageable. To cut more, tighten activities first or lower the nightly hotel cost.",
      replyPaceTransfer: "This trip spans {count} destinations, so transfer days are my biggest concern. Leave at least half a day of buffer when moving between cities or islands.",
      replyPaceLight: "I do not see a major overpacked issue yet. In fact, {count} day(s) look light. You could add one afternoon stop or dinner plan to make the rhythm feel fuller.",
      replyPaceSteady: "The current density looks fairly manageable. If you want it to feel even safer, keep the evening before an early start a little lighter.",
      replyReminderFew: "You are still light on reminders. I would add at least three types: a document check, a hotel or transport confirmation, and a two-hour reminder before your most important activity.",
      replyReminderEnough: "You already have {count} reminders. The next smart move is a 48-hour pre-departure checklist plus one reminder for the most critical booking.",
      replySavedMore: "You have {count} saved places, but not many have turned into real itinerary items yet. Move your top 1 or 2 into the plan and keep the rest as backups.",
      replySavedTight: "Your saved places and itinerary are fairly aligned now. The next upgrade is to add more detailed activities and transfer logic within each destination.",
      replyDays: "Based on your current setup, this trip spans about {days} day(s), and your next key stop is {destination}. I would keep one main activity, one secondary activity, and some buffer each day.",
      replyGeneral: "I reviewed your itinerary, budget, reminders, and saved places again. Your next plan is {destination} · {time}, and the per-person budget is about {budget}. Ask me things like \"Is the budget high?\", \"Is the trip too packed?\", or \"What reminders am I missing?\"."
    }
  },
  zh: {
    locale: "zh-CN",
    appTitle: "TripGo 旅行助手",
    page: {
      homeTitle: "首页",
      homeSubtitle: "搜索目的地、浏览推荐景点，把想去的地方先收进计划。",
      browseTitle: "目的地浏览",
      tripsTitle: "行程",
      tripsSubtitle: "创建你的 travel plan，按日期把活动排好。",
      createPlanTitle: "创建行程",
      itineraryTitle: "我的行程单",
      itineraryNote: "按时间排序",
      notificationsTitle: "通知",
      notificationsSubtitle: "提醒、收藏更新和行程节点都会集中在这里。",
      createReminderTitle: "创建提醒",
      notificationCenterTitle: "通知中心",
      notificationCenterNote: "最新在上",
      profileTitle: "我的",
      profileSubtitle: "管理收藏、预算和账号状态。",
      accountLoginTitle: "账号登录",
      savedSpotsTitle: "收藏景点",
      savedSpotsNote: "Attraction Bookmarking",
      budgetTitle: "预算计算",
      budgetTotalTitle: "预计总预算",
      budgetPerPersonTitle: "人均预算",
      agentPageTitle: "AI Agent",
      agentPageSubtitle: "识别你当前的行程、预算和提醒，给出更具体的旅行建议。",
      agentRecognitionTitle: "行程识别",
      agentSuggestionsTitle: "AI 建议",
      agentSuggestionsNote: "根据当前数据实时更新",
      agentActionsTitle: "快捷操作",
      agentActionsNote: "一键补动作",
      agentChatTitle: "AI Chat",
      agentChatNote: "继续追问你的行程"
    },
    aria: {
      overview: "概览",
      bottomNav: "底部导航",
      language: "语言"
    },
    tabs: {
      home: "首页",
      trips: "行程",
      notifications: "通知",
      profile: "我的"
    },
    metrics: {
      seasonal: "当季推荐",
      saved: "收藏",
      plans: "行程"
    },
    labels: {
      destination: "目的地",
      date: "日期",
      time: "时间",
      activity: "活动",
      notes: "备注",
      reminderTitle: "提醒标题",
      reminderType: "提醒类型",
      travelers: "人数",
      days: "天数",
      transport: "交通",
      hotel: "住宿/晚",
      food: "餐饮/天",
      activities: "活动",
      misc: "其他支出",
      destinationCount: "目的地",
      nextDeparture: "最近出发",
      perPerson: "人均预算",
      reminders: "提醒数量",
      account: "账号",
      password: "密码"
    },
    placeholders: {
      search: "搜索城市、风格、景点",
      activity: "例如：海边日落晚餐",
      note: "交通、预订号、同行人信息",
      reminderTitle: "例如：确认酒店入住",
      chat: "例如：这份行程会不会太赶？",
      account: "手机号或用户名",
      password: "输入密码"
    },
    buttons: {
      addPlan: "加入行程",
      smartPlan: "加入推荐行程",
      addReminder: "添加提醒",
      sampleReminder: "生成示例提醒",
      login: "立即登录",
      logout: "退出登录",
      addToPlan: "加入行程",
      saved: "已收藏",
      save: "收藏",
      delete: "删除",
      useForPlan: "去做行程",
      removeSaved: "取消收藏",
      send: "发送",
      agentPlan: "去补行程",
      agentNotify: "生成出发提醒"
    },
    notifyTypes: {
      prep: "出发准备",
      booking: "预订确认",
      itinerary: "行程节点",
      budget: "预算复查",
      saved: "收藏更新"
    },
    filters: {
      all: "全部",
      island: "海岛",
      culture: "文化",
      city: "城市",
      nature: "自然"
    },
    status: {
      loggedIn: "已登录",
      loggedOut: "未登录",
      noTrip: "暂无安排",
      latestFirst: "最新在上",
      analyzed: "已分析",
      sortedByTime: "按时间排序"
    },
    summary: {
      destination: "目的地",
      nextDeparture: "最近出发",
      perPersonBudget: "人均预算",
      reminders: "提醒数量",
      notScheduled: "未安排"
    },
    counts: {
      results: "{count} 个结果",
      items: "{count} 条",
      plansRecognized: "已识别 {count} 条行程"
    },
    auth: {
      panelTitle: "账号登录",
      loginSuccess: "登录成功",
      logoutSuccess: "已退出登录",
      missingFields: "请先输入账号和密码",
      shortPassword: "密码至少输入 4 位"
    },
    empty: {
      destinations: "没有找到符合条件的目的地，换个关键词再试试。",
      itinerary: "还没有行程，先从“创建行程”里添加一项。",
      bookmarks: "还没有收藏，去首页点一下“收藏”就会出现在这里。",
      notifications: "还没有通知，添加一个提醒试试。"
    },
    budget: {
      transport: "交通",
      hotel: "住宿",
      food: "餐饮",
      activities: "门票与活动",
      misc: "其他支出"
    },
    prompts: {
      carryDestination: "目的地已带入行程",
      planAdded: "行程已添加",
      planDeleted: "已删除行程",
      reminderAdded: "提醒已添加",
      reminderDeleted: "已删除通知",
      savedAdded: "已加入收藏",
      savedRemoved: "已取消收藏",
      sampleReminder: "已生成示例提醒",
      goCompletePlan: "去补完整行程吧",
      agentReminderAdded: "AI 已帮你补了一条出发提醒"
    },
    notifications: {
      passportCheck: "检查护照与签证材料",
      savedDestination: "已收藏 {destination}",
      itineraryEntry: "{destination} · {activity}",
      transferCheck: "出发前确认接送机",
      finalCheck: "出发前再次确认证件与订单"
    },
    agent: {
      readingTitle: "正在读取你的旅行安排",
      readingSubtitle: "根据现有信息生成建议。",
      recognizedTitle: "已识别你的核心旅行计划",
      recognizedSubtitle: "最近一段行程是 {destination} · {time}。",
      noTripTitle: "我还没识别到可执行行程",
      noTripSubtitle: "先去“行程”页添加第一条安排，我会继续给你更具体的建议。",
      levelWarn: "优先处理",
      levelGood: "状态良好",
      levelNormal: "建议关注",
      greetingWithTrip: "我已经读到你最近的安排是 {destination} · {time}，目前人均预算约 {budget}。你可以继续问我节奏、预算、提醒或目的地取舍。",
      greetingNoTrip: "我还没读到完整行程。你可以先加一条 itinerary，再来问我节奏、预算或提醒准备。",
      summaryNoTrip: "未安排",
      insightNoTripTitle: "先补一条核心行程",
      insightNoTripBody: "现在还没有任何 itinerary。建议先确定出发日期、首站目的地和一个必须完成的活动，AI 才能继续判断节奏是否合理。",
      insightSoonTitle: "出发时间很近",
      insightSoonBody: "距离最近的行程不到 3 天，建议优先检查证件、酒店确认单和出发交通，并提前生成出发提醒。",
      insightPrepTitle: "进入出发准备期",
      insightPrepBody: "你的下一段行程已经比较近了，可以开始核对接送机、酒店入住时间和需要预订的热门活动。",
      insightSparseTitle: "当前行程还比较稀疏",
      insightSparseBody: "现在只安排了 1 个行程节点。建议补上到达交通、住宿 check-in 或晚间活动，这样每天的节奏会更完整。",
      insightThinDaysTitle: "有些日期安排偏少",
      insightThinDaysBody: "我识别到 {count} 天只有 1 个或更少的节点，可以补一条用餐、交通或备选活动，让行程更稳。",
      insightTransferTitle: "跨目的地切换要留交通缓冲",
      insightTransferBody: "你的行程涉及 {count} 个目的地，建议在城市切换日预留至少半天机动时间，避免转场太紧。",
      insightEarlyTitle: "存在较早出发的安排",
      insightEarlyBody: "我识别到早于 08:00 的活动，建议前一晚确认闹钟、早餐和交通方式，避免早班行程出错。",
      insightBudgetHighTitle: "人均预算偏高",
      insightBudgetHighBody: "当前人均预算约为 {budget}。如果你想压缩成本，优先看住宿和活动支出，这两项通常最有优化空间。",
      insightBudgetClearTitle: "预算结构比较清晰",
      insightBudgetClearBody: "当前预算已覆盖交通、住宿、餐饮和活动，人均约 {budget}，已经适合继续细化执行。",
      insightNoReminderTitle: "提醒系统还是空的",
      insightNoReminderBody: "建议至少添加一条出发前提醒和一条酒店确认提醒，这样 AI 才能帮你减少遗漏。",
      insightFewReminderTitle: "提醒数量还不多",
      insightFewReminderBody: "目前提醒较少，可以再补一个出发前 48 小时提醒，或者给重要活动加上确认通知。",
      insightSavedMoreTitle: "收藏比已安排的内容更多",
      insightSavedMoreBody: "你已经收藏了 {count} 个目的地，但真正放进行程的还不多。可以把收藏当作备选池，优先转化最想去的 1 到 2 个。",
      insightHealthyTitle: "当前行程状态不错",
      insightHealthyBody: "我没有识别到明显缺口。你现在可以继续补图片、确认预订细节，或者再加一些备选活动提升灵活性。",
      chatAgent: "AI Agent",
      chatUser: "你",
      replyNoTrip: "现在还没有可分析的行程。我建议你先补上目的地、日期和一个核心活动，我就可以继续帮你判断节奏、预算和提醒是否合理。",
      replyBudgetHigh: "从当前数据看，人均预算约 {budget}，偏高一些。最值得先压缩的是住宿和活动，其次再看交通是否有更合适的班次。",
      replyBudgetOkay: "你当前人均预算约 {budget}，整体还算稳。要继续省一点，可以先收紧活动支出，或者把住宿单价往下调一档。",
      replyPaceTransfer: "这份行程有 {count} 个目的地，转场是我最担心的地方。建议在跨城市或跨岛当天至少留半天缓冲，避免把交通和游玩塞在同一段里。",
      replyPaceLight: "目前我没看到明显过赶，反而有 {count} 天安排偏少。你可以适当补一条午后活动或晚间用餐点，让节奏更完整。",
      replyPaceSteady: "从现在的节点密度看，节奏还算可控。如果你想更稳一点，可以把最早出发的活动前一晚安排得更轻，避免第二天太赶。",
      replyReminderFew: "你现在的提醒偏少。我建议最少补 3 类：出发前证件检查、酒店或交通确认、重要活动前 2 小时提醒。这样临近出发时会安心很多。",
      replyReminderEnough: "你已经有 {count} 条提醒了。下一步更适合补一条出发前 48 小时的总检查提醒，再给最关键的活动单独加确认通知。",
      replySavedMore: "你现在收藏了 {count} 个地点，但真正在行程里的还不多。建议优先把最想去的 1 到 2 个转成正式安排，其余保留为备选。",
      replySavedTight: "当前收藏和行程数量比较接近，说明选择已经收敛了。接下来更值得补的是每个目的地里的具体活动和转场安排。",
      replyDays: "按照你现在的设置，这趟旅行大约是 {days} 天，最近一段在 {destination}。我的建议是每天保留 1 个主活动、1 个辅助活动，再留一点机动时间。",
      replyGeneral: "我已经结合你的行程、预算、提醒和收藏重新看了一遍。现在最近的安排是 {destination} · {time}，人均预算约 {budget}。如果你愿意，可以继续直接问我“预算高吗”“会不会太赶”“提醒还缺什么”。"
    }
  }
};

const destinations = [
  {
    id: 1,
    image: "img/sanya.jpeg",
    name: { en: "Sanya", zh: "三亚" },
    country: { en: "China", zh: "中国" },
    category: "island",
    tags: { en: ["Beach", "Resort", "Family"], zh: ["海滩", "度假", "亲子"] },
    rating: "4.8",
    season: { en: "Best in winter", zh: "冬季热门" },
    budget: { en: "Mid-high budget", zh: "中高预算" },
    summary: {
      en: "Great for beachfront hotels, surf experiences, and an easy resort rhythm.",
      zh: "适合安排海边酒店、冲浪体验和轻松度假节奏。"
    }
  },
  {
    id: 2,
    image: "img/jingdu.jpeg",
    name: { en: "Kyoto", zh: "京都" },
    country: { en: "Japan", zh: "日本" },
    category: "culture",
    tags: { en: ["Temple", "Matcha", "Walks"], zh: ["寺院", "抹茶", "散步"] },
    rating: "4.9",
    season: { en: "Best in spring & autumn", zh: "春秋适合" },
    budget: { en: "Mid-high budget", zh: "中高预算" },
    summary: {
      en: "Temples, gardens, and narrow lanes are close together, making it ideal for slow exploration.",
      zh: "寺院和巷弄很集中，适合慢慢逛，把城市走透。"
    }
  },
  {
    id: 3,
    image: "img/xinjiapo.jpg",
    name: { en: "Singapore", zh: "新加坡" },
    country: { en: "Singapore", zh: "新加坡" },
    category: "city",
    tags: { en: ["Shopping", "Food", "Family"], zh: ["购物", "美食", "亲子"] },
    rating: "4.7",
    season: { en: "Good year-round", zh: "全年可去" },
    budget: { en: "Mid budget", zh: "中预算" },
    summary: {
      en: "A smooth urban trip for quick, efficient travel with strong food and family-friendly options.",
      zh: "城市动线顺，适合短途高效率旅行和家庭出游。"
    }
  },
  {
    id: 4,
    image: "img/yunnan.jpg",
    name: { en: "Yunnan", zh: "云南" },
    country: { en: "China", zh: "中国" },
    category: "nature",
    tags: { en: ["Old towns", "Mountains", "Slow travel"], zh: ["古镇", "山野", "慢旅"] },
    rating: "4.8",
    season: { en: "Good all year", zh: "全年可排" },
    budget: { en: "Mid-low budget", zh: "中低预算" },
    summary: {
      en: "Easy to combine old towns with natural scenery, and flexible enough for both short and longer stays.",
      zh: "可以串联古镇和自然风景，适合多天慢节奏旅行。"
    }
  },
  {
    id: 5,
    name: { en: "Istanbul", zh: "伊斯坦布尔" },
    country: { en: "Turkey", zh: "土耳其" },
    category: "city",
    tags: { en: ["Architecture", "Night views", "Food"], zh: ["建筑", "夜景", "美食"] },
    rating: "4.8",
    season: { en: "Good all year", zh: "四季皆可" },
    budget: { en: "Mid budget", zh: "中预算" },
    summary: {
      en: "Historic architecture and rich night views make it ideal for photo routes and food-focused evenings.",
      zh: "历史建筑和城市夜景兼具，适合安排拍照与美食路线。"
    }
  },
  {
    id: 6,
    name: { en: "Bali", zh: "巴厘岛" },
    country: { en: "Indonesia", zh: "印度尼西亚" },
    category: "island",
    tags: { en: ["Sunset", "Spa", "Villa"], zh: ["日落", "SPA", "别墅"] },
    rating: "4.7",
    season: { en: "Dry season works best", zh: "旱季更稳" },
    budget: { en: "Mid budget", zh: "中预算" },
    summary: {
      en: "A strong island-holiday prototype with lots of villa, spa, and sunset dining options.",
      zh: "很适合做海岛度假原型，酒店和活动选择都很丰富。"
    }
  }
];

function loadAuthState() {
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (!raw) {
      return { loggedIn: false, name: "", account: "", loginAt: 0 };
    }
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.loggedIn || !parsed.name) {
      return { loggedIn: false, name: "", account: "", loginAt: 0 };
    }
    return {
      loggedIn: true,
      name: parsed.name,
      account: parsed.account || parsed.name,
      loginAt: parsed.loginAt || Date.now()
    };
  } catch (error) {
    return { loggedIn: false, name: "", account: "", loginAt: 0 };
  }
}

function loadLanguageState() {
  try {
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return saved === "zh" ? "zh" : "en";
  } catch (error) {
    return "en";
  }
}

function loadDesignVersion() {
  try {
    const saved = window.localStorage.getItem(DESIGN_VERSION_STORAGE_KEY);
    return saved === "concept-b" || saved === "final" ? saved : "concept-a";
  } catch (error) {
    return "concept-a";
  }
}

const state = {
  language: loadLanguageState(),
  designVersion: loadDesignVersion(),
  activeTab: "home",
  activeFilter: "all",
  searchTerm: "",
  auth: loadAuthState(),
  bookmarks: new Set([2, 4]),
  itinerary: [
    {
      id: crypto.randomUUID(),
      destinationId: 2,
      date: "2026-05-12",
      time: "09:00",
      activity: "Morning walk in Arashiyama Bamboo Grove",
      note: "Leave half a day free and wear comfortable shoes."
    }
  ],
  notifications: [
    {
      id: crypto.randomUUID(),
      kind: "custom",
      title: translations.en.notifications.passportCheck,
      date: "2026-05-05",
      time: "18:30",
      type: "prep",
      createdAt: Date.now() - 5000
    }
  ],
  agentChatHistory: []
};

const languageSelect = document.getElementById("languageSelect");
const searchInput = document.getElementById("searchInput");
const homeScreen = document.getElementById("screenHome");
const homeHero = document.getElementById("homeHero");
const homeBrowseSection = document.getElementById("homeBrowseSection");
const metricStrip = document.getElementById("metricStrip");
const filterRow = document.getElementById("filterRow");
const homeHeroTopline = homeHero.querySelector(".hero-topline");
const searchShell = homeHero.querySelector(".search-shell");
const destinationList = document.getElementById("destinationList");
const destinationCount = document.getElementById("destinationCount");
const savedCount = document.getElementById("savedCount");
const planCount = document.getElementById("planCount");
const resultCount = document.getElementById("resultCount");
const tripsScreen = document.getElementById("screenTrips");
const tripsHeader = document.getElementById("tripsHeader");
const tripCreateSection = document.getElementById("tripCreateSection");
const tripItinerarySection = document.getElementById("tripItinerarySection");
const planDestination = document.getElementById("planDestination");
const itineraryList = document.getElementById("itineraryList");
const notificationsScreen = document.getElementById("screenNotifications");
const notificationsHeader = document.getElementById("notificationsHeader");
const notificationCreateSection = document.getElementById("notificationCreateSection");
const notificationCenterSection = document.getElementById("notificationCenterSection");
const notificationList = document.getElementById("notificationList");
const profileScreen = document.getElementById("screenProfile");
const profileHeader = document.getElementById("profileHeader");
const profileAuthSection = document.getElementById("profileAuthSection");
const profileSavedSection = document.getElementById("profileSavedSection");
const profileBudgetSection = document.getElementById("profileBudgetSection");
const bookmarkList = document.getElementById("bookmarkList");
const nextTripLabel = document.getElementById("nextTripLabel");
const notificationCount = document.getElementById("notificationCount");
const todayLabel = document.getElementById("todayLabel");
const budgetTotalLabel = document.getElementById("budgetTotalLabel");
const budgetTotal = document.getElementById("budgetTotal");
const budgetPerPerson = document.getElementById("budgetPerPerson");
const budgetBreakdown = document.getElementById("budgetBreakdown");
const toastStack = document.getElementById("toastStack");
const profileAvatar = document.getElementById("profileAvatar");
const profileName = document.getElementById("profileName");
const profileSubtitle = document.getElementById("profileSubtitle");
const authStatusLabel = document.getElementById("authStatusLabel");
const authPanel = document.getElementById("authPanel");
const agentTitle = document.getElementById("agentTitle");
const agentSubtitle = document.getElementById("agentSubtitle");
const agentConfidence = document.getElementById("agentConfidence");
const agentSummary = document.getElementById("agentSummary");
const agentInsightList = document.getElementById("agentInsightList");
const agentChatMessages = document.getElementById("agentChatMessages");
const agentChatForm = document.getElementById("agentChatForm");
const agentChatInput = document.getElementById("agentChatInput");
const agentScreen = document.getElementById("screenAgent");
const agentHeader = document.getElementById("agentHeader");
const agentHeroSection = document.getElementById("agentHeroSection");
const agentSummarySection = document.getElementById("agentSummarySection");
const agentSuggestionsSection = document.getElementById("agentSuggestionsSection");
const agentActionsSection = document.getElementById("agentActionsSection");
const agentChatSection = document.getElementById("agentChatSection");
const infoRailLeft = document.getElementById("infoRailLeft");
const infoRailRight = document.getElementById("infoRailRight");
const designChips = document.querySelectorAll(".design-chip");

const homeUtilitySection = document.createElement("section");
homeUtilitySection.id = "homeUtilitySection";
homeUtilitySection.className = "content-section design-utility-section";

const designNotes = {
  "concept-a": {
    home: {
      left: [
        {
          kicker: "3-up A",
          lead: true,
          title: "Compact home-first concept.",
          body: "This early direction keeps the home screen practical and flat, focusing on fast scanning before the user commits to planning."
        },
        {
          index: "01",
          heading: "Browse, Search, Switch Language",
          body: "Destination cards, keyword search, and English/Chinese switching are grouped together as the main discovery tools."
        }
      ],
      right: []
    },
    trips: {
      left: [
        {
          kicker: "3-up A",
          lead: true,
          title: "Simple trip builder.",
          body: "This version treats itinerary creation as a form-first workflow with fewer visual layers and less emphasis on presentation."
        },
        {
          index: "03",
          heading: "Travel Plan Creation",
          body: "Users choose a destination, date, time, and activity, then review the plan in a plain chronological list."
        }
      ],
      right: []
    },
    notifications: {
      left: [
        {
          kicker: "3-up A",
          lead: true,
          title: "Reminder tools kept basic.",
          body: "The notifications page is positioned as a straightforward task list for travel readiness rather than a rich activity center."
        },
        {
          index: "06",
          heading: "Notifications",
          body: "The focus is on adding and reviewing practical reminders such as departure checks and booking confirmations."
        }
      ],
      right: []
    },
    profile: {
      left: [
        {
          kicker: "3-up A",
          lead: true,
          title: "Saved places and budget in one utility page.",
          body: "This concept combines personal trip tools into a simple account-style area instead of separating them into richer modules."
        },
        {
          index: "04/05",
          heading: "Bookmarks + Budget",
          body: "Saved attractions and cost estimation appear together to support quick feasibility checks before deeper planning."
        }
      ],
      right: []
    },
    agent: {
      left: [
        {
          kicker: "3-up A",
          lead: true,
          title: "AI as a lightweight review layer.",
          body: "In this rougher concept, the AI page is treated as a simple summary assistant with minimal surrounding structure."
        },
        {
          index: "07",
          heading: "AI Travel Analysis",
          body: "The system looks at itinerary, reminders, and budget signals to flag issues and suggest the next planning move."
        }
      ],
      right: []
    }
  },
  "concept-b": {
    home: {
      left: [
        {
          kicker: "3-up B",
          lead: true,
          title: "Discovery with a little more structure.",
          body: "This version starts to separate orientation and decision-making, but still stays intentionally lower fidelity than the final direction."
        }
      ],
      right: [
        {
          index: "01",
          heading: "Destination Browsing",
          body: "Destination cards help users compare places at a glance."
        },
        {
          index: "02",
          heading: "Search + Language",
          body: "Keyword search and bilingual switching make the home screen easier to use for different audiences."
        }
      ]
    },
    trips: {
      left: [
        {
          kicker: "3-up B",
          lead: true,
          title: "Form and itinerary shown as two steps.",
          body: "The page starts to balance data entry with schedule review, but still keeps a very clear wireframe hierarchy."
        }
      ],
      right: [
        {
          index: "03",
          heading: "Travel Plan Creation",
          body: "The itinerary builder supports date-based scheduling with lightweight activity notes."
        },
        {
          index: "Flow",
          heading: "Chronological Review",
          body: "Plans are read as a timeline so users can judge pacing more easily."
        }
      ]
    },
    notifications: {
      left: [
        {
          kicker: "3-up B",
          lead: true,
          title: "Alert management with clearer support text.",
          body: "This option gives reminders a bit more structure while still looking like a planning draft."
        }
      ],
      right: [
        {
          index: "06",
          heading: "Notifications",
          body: "Users can create reminders for bookings, departure prep, and itinerary events."
        },
        {
          index: "Goal",
          heading: "Miss Fewer Details",
          body: "Important travel actions stay visible in one running list."
        }
      ]
    },
    profile: {
      left: [
        {
          kicker: "3-up B",
          lead: true,
          title: "Personal planning tools, still understated.",
          body: "Saved places and cost estimation are clearer here, though the overall visual system is still intentionally simple."
        }
      ],
      right: [
        {
          index: "04",
          heading: "Attraction Bookmarking",
          body: "Users save promising places before promoting them into the itinerary."
        },
        {
          index: "05",
          heading: "Budget Calculation",
          body: "Trip cost inputs support a quick total and per-person estimate."
        }
      ]
    },
    agent: {
      left: [
        {
          kicker: "3-up B",
          lead: true,
          title: "AI shown as a planning companion.",
          body: "Compared with concept A, this one frames AI as a more explicit review surface while still remaining sketch-like."
        }
      ],
      right: [
        {
          index: "07",
          heading: "AI Travel Analysis",
          body: "The system evaluates trip density, reminders, and budget signals."
        },
        {
          index: "Output",
          heading: "Suggested Next Steps",
          body: "Feedback is turned into concrete prompts that help the user continue planning."
        }
      ]
    }
  },
  final: {
    home: {
      left: [
        {
          kicker: "Final 1-up",
          lead: true,
          title: "Discover and narrow down destinations.",
          body: "This final direction uses a richer wireframe language to make the home screen feel more guided, informative, and presentation-ready."
        },
        {
          index: "01",
          heading: "Destination Browsing",
          body: "Users can scan destination cards, compare travel styles, and understand each option through tags, summaries, and visual placeholders."
        }
      ],
      right: [
        {
          index: "02",
          heading: "Destination Search",
          body: "The search bar supports quick narrowing by city, attraction, or travel style, helping the user move from a large list to a useful candidate set."
        },
        {
          index: "Lang",
          heading: "Language Switching",
          body: "The language selector lets users switch between English and Chinese so labels, prompts, and planning content feel more accessible."
        },
        {
          index: "Flow",
          heading: "Discovery Workflow",
          body: "Browse first, search second, then save promising places before the itinerary becomes more detailed."
        }
      ]
    },
    trips: {
      left: [
        {
          kicker: "Final 1-up",
          lead: true,
          title: "Turn ideas into an actual itinerary.",
          body: "The final layout gives trip planning more hierarchy and makes the transition from form entry to schedule review feel clearer."
        },
        {
          index: "03",
          heading: "Travel Plan Creation",
          body: "Travelers can create itinerary entries by selecting a destination, assigning date and time, and describing the activity in a structured way."
        }
      ],
      right: [
        {
          index: "Flow",
          heading: "Time-Based Organization",
          body: "The itinerary list is arranged chronologically so users can understand the trip as a sequence instead of a loose collection of ideas."
        },
        {
          index: "Goal",
          heading: "Structured Scheduling",
          body: "Date, time, activity, and notes are separated into clear fields, making each plan easier to create and verify."
        }
      ]
    },
    notifications: {
      left: [
        {
          kicker: "Final 1-up",
          lead: true,
          title: "Keep important travel tasks visible.",
          body: "The final version presents reminders as a more legible operational layer for the trip, not just an extra list."
        },
        {
          index: "06",
          heading: "Notifications",
          body: "Reminder items can cover departure preparation, booking checks, itinerary events, and other small but important actions."
        }
      ],
      right: [
        {
          index: "Flow",
          heading: "Reminder Coverage",
          body: "Notifications support preparation before the trip and coordination during the trip, not just one-time alerts."
        },
        {
          index: "Goal",
          heading: "Reduce Missed Steps",
          body: "Important confirmations and itinerary moments stay visible in one place so operational details are less likely to be forgotten."
        }
      ]
    },
    profile: {
      left: [
        {
          kicker: "Final 1-up",
          lead: true,
          title: "Manage saved ideas and cost planning.",
          body: "This page combines personal trip preparation tools while giving bookmarking and budgeting distinct roles."
        },
        {
          index: "04",
          heading: "Attraction Bookmarking",
          body: "Users can keep a personal collection of saved destinations before deciding which places should become scheduled itinerary items."
        }
      ],
      right: [
        {
          index: "05",
          heading: "Travel Budget Calculation",
          body: "The budget module estimates total cost and per-person spending using transport, hotel, food, activities, and miscellaneous expenses."
        },
        {
          index: "Goal",
          heading: "Feasibility Check",
          body: "This helps users judge whether a trip idea is still realistic before making the plan more complex or financially committing to bookings."
        }
      ]
    },
    agent: {
      left: [
        {
          kicker: "Final 1-up",
          lead: true,
          title: "Interpret the trip instead of only storing it.",
          body: "The final AI page feels more intentional by positioning analysis, action, and follow-up questions as a coherent decision layer."
        },
        {
          index: "07",
          heading: "AI Travel Analysis",
          body: "The AI engine reviews schedule density, reminders, saved places, and budget signals to identify weak points and recommend smarter moves."
        }
      ],
      right: [
        {
          index: "Flow",
          heading: "Insight Generation",
          body: "The AI layer turns stored travel data into interpretation, identifying whether the plan feels sparse, rushed, under-prepared, or financially heavy."
        },
        {
          index: "Output",
          heading: "Actionable Suggestions",
          body: "Instead of generic travel tips, the system proposes next actions based on the user’s own itinerary, reminder state, and budget setup."
        }
      ]
    }
  }
};

function getLocale() {
  return translations[state.language].locale;
}

function t(path, vars = {}) {
  const parts = path.split(".");
  let value = translations[state.language];
  for (const part of parts) {
    value = value?.[part];
  }
  if (typeof value !== "string") {
    return path;
  }
  return value.replace(/\{(\w+)\}/g, (_, key) => String(vars[key] ?? ""));
}

function localize(value) {
  if (value && typeof value === "object" && "en" in value && "zh" in value) {
    return value[state.language];
  }
  return value;
}

function persistLanguage() {
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, state.language);
  } catch (error) {
    return;
  }
}

function persistDesignVersion() {
  try {
    window.localStorage.setItem(DESIGN_VERSION_STORAGE_KEY, state.designVersion);
  } catch (error) {
    return;
  }
}

function reorderChildren(parent, children) {
  children.forEach((child) => parent.appendChild(child));
}

function persistAuthState() {
  try {
    if (state.auth.loggedIn) {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state.auth));
    } else {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  } catch (error) {
    return;
  }
}

function toInputDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

function formatCurrency(amount) {
  return new Intl.NumberFormat(getLocale(), {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0
  }).format(amount);
}

function formatDateTime(dateStr, timeStr) {
  const date = new Date(dateStr + "T" + timeStr);
  return new Intl.DateTimeFormat(getLocale(), {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(date);
}

function getTimeLabel() {
  return new Intl.DateTimeFormat(getLocale(), {
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date());
}

function getInitials(name) {
  if (!name) {
    return "TG";
  }
  const trimmed = name.trim();
  if (!trimmed) {
    return "TG";
  }
  if (trimmed.length === 1) {
    return trimmed.toUpperCase();
  }
  return trimmed.slice(0, 2).toUpperCase();
}

function getDestinationById(id) {
  return destinations.find((item) => item.id === Number(id)) || null;
}

function getDestinationName(id) {
  const destination = getDestinationById(id);
  return destination ? localize(destination.name) : "";
}

function getNotificationTypeLabel(type) {
  return t("notifyTypes." + type);
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
}

function setPlaceholder(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.placeholder = value;
  }
}

function applyStaticTranslations() {
  document.documentElement.lang = state.language === "zh" ? "zh-CN" : "en";
  document.title = t("appTitle");
  languageSelect.value = state.language;
  languageSelect.setAttribute("aria-label", t("aria.language"));

  document.getElementById("metricStrip").setAttribute("aria-label", t("aria.overview"));
  document.getElementById("tabBar").setAttribute("aria-label", t("aria.bottomNav"));

  setText("homeTitle", t("page.homeTitle"));
  setText("homeSubtitle", t("page.homeSubtitle"));
  setText("metricSeasonalLabel", t("metrics.seasonal"));
  setText("metricSavedLabel", t("metrics.saved"));
  setText("metricPlansLabel", t("metrics.plans"));
  setText("browseTitle", t("page.browseTitle"));
  setText("tripsTitle", t("page.tripsTitle"));
  setText("tripsSubtitle", t("page.tripsSubtitle"));
  setText("createPlanTitle", t("page.createPlanTitle"));
  setText("itineraryTitle", t("page.itineraryTitle"));
  setText("itineraryNote", t("status.sortedByTime"));
  setText("notificationsTitle", t("page.notificationsTitle"));
  setText("notificationsSubtitle", t("page.notificationsSubtitle"));
  setText("createReminderTitle", t("page.createReminderTitle"));
  setText("notificationCenterTitle", t("page.notificationCenterTitle"));
  setText("notificationCenterNote", t("status.latestFirst"));
  setText("accountLoginTitle", t("page.accountLoginTitle"));
  setText("savedSpotsTitle", t("page.savedSpotsTitle"));
  setText("savedSpotsNote", t("page.savedSpotsNote"));
  setText("budgetTitle", t("page.budgetTitle"));
  setText("budgetTotalTitle", t("page.budgetTotalTitle"));
  setText("budgetPerPersonTitle", t("page.budgetPerPersonTitle"));
  setText("agentPageTitle", t("page.agentPageTitle"));
  setText("agentPageSubtitle", t("page.agentPageSubtitle"));
  setText("agentRecognitionTitle", t("page.agentRecognitionTitle"));
  setText("agentSuggestionsTitle", t("page.agentSuggestionsTitle"));
  setText("agentSuggestionsNote", t("page.agentSuggestionsNote"));
  setText("agentActionsTitle", t("page.agentActionsTitle"));
  setText("agentActionsNote", t("page.agentActionsNote"));
  setText("agentPlanButton", t("buttons.agentPlan"));
  setText("agentNotifyButton", t("buttons.agentNotify"));
  setText("agentChatTitle", t("page.agentChatTitle"));
  setText("agentChatNote", t("page.agentChatNote"));
  setText("agentChatSendButton", t("buttons.send"));

  setText("planDestinationLabel", t("labels.destination"));
  setText("planDateLabel", t("labels.date"));
  setText("planTimeLabel", t("labels.time"));
  setText("planActivityLabel", t("labels.activity"));
  setText("planNoteLabel", t("labels.notes"));
  setText("addPlanButton", t("buttons.addPlan"));
  setText("smartPlanButton", t("buttons.smartPlan"));

  setText("notifyTitleLabel", t("labels.reminderTitle"));
  setText("notifyDateLabel", t("labels.date"));
  setText("notifyTimeLabel", t("labels.time"));
  setText("notifyTypeLabel", t("labels.reminderType"));
  setText("notifyTypePrep", t("notifyTypes.prep"));
  setText("notifyTypeBooking", t("notifyTypes.booking"));
  setText("notifyTypeItinerary", t("notifyTypes.itinerary"));
  setText("notifyTypeBudget", t("notifyTypes.budget"));
  setText("addReminderButton", t("buttons.addReminder"));
  setText("seedNoticeButton", t("buttons.sampleReminder"));

  setText("travelersLabel", t("labels.travelers"));
  setText("tripDaysLabel", t("labels.days"));
  setText("transportLabel", t("labels.transport"));
  setText("hotelLabel", t("labels.hotel"));
  setText("foodLabel", t("labels.food"));
  setText("activityCostLabel", t("labels.activities"));
  setText("miscLabel", t("labels.misc"));

  setText("tabHome", t("tabs.home"));
  setText("tabTrips", t("tabs.trips"));
  setText("tabNotifications", t("tabs.notifications"));
  setText("tabProfile", t("tabs.profile"));

  setPlaceholder("searchInput", t("placeholders.search"));
  setPlaceholder("planActivity", t("placeholders.activity"));
  setPlaceholder("planNote", t("placeholders.note"));
  setPlaceholder("notifyTitle", t("placeholders.reminderTitle"));
  setPlaceholder("agentChatInput", t("placeholders.chat"));
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  toastStack.appendChild(toast);
  window.setTimeout(() => toast.remove(), 2400);
}

function renderInfoPanel(panel) {
  const badge = panel.kicker
    ? `<span class="info-kicker">${panel.kicker}</span>`
    : `<span class="info-index">${panel.index || ""}</span>`;
  const title = panel.lead ? `<h2>${panel.title}</h2>` : `<h3>${panel.heading}</h3>`;
  return `
    <section class="info-panel ${panel.lead ? "info-panel-lead" : ""}">
      ${badge}
      ${title}
      <p>${panel.body}</p>
    </section>
  `;
}

function ensureHomeSearchUtility(version) {
  if (version === "final") {
    homeHero.insertBefore(homeHeroTopline, homeHero.firstChild);
    homeHero.appendChild(searchShell);
    homeBrowseSection.appendChild(filterRow);
    homeUtilitySection.remove();
    return;
  }

  if (!homeUtilitySection.isConnected) {
    homeScreen.insertBefore(homeUtilitySection, homeHero);
  }

  if (version === "concept-a") {
    homeUtilitySection.innerHTML = `
      <div class="design-utility-card">
        <div class="design-utility-head">
          <span>Search Tools</span>
          <p>Search and language switching are separated from the hero in this early concept.</p>
        </div>
        <div class="design-utility-stack" id="homeUtilityStack"></div>
      </div>
    `;
    const stack = document.getElementById("homeUtilityStack");
    stack.appendChild(homeHeroTopline);
    stack.appendChild(searchShell);
    homeBrowseSection.appendChild(filterRow);
    return;
  }

  homeUtilitySection.innerHTML = `
    <div class="design-utility-card">
      <div class="design-utility-head">
        <span>Explore Panel</span>
        <p>This option combines search and category filtering in one browsing workspace.</p>
      </div>
      <div class="design-utility-stack" id="homeUtilityStack"></div>
    </div>
  `;
  const stack = document.getElementById("homeUtilityStack");
  homeHero.insertBefore(homeHeroTopline, homeHero.firstChild);
  stack.appendChild(searchShell);
  stack.appendChild(filterRow);
}

function applyScreenLayouts(version) {
  ensureHomeSearchUtility(version);

  if (version === "concept-a") {
    reorderChildren(homeScreen, [homeUtilitySection, homeHero, homeBrowseSection, destinationList, metricStrip]);
    reorderChildren(tripsScreen, [tripsHeader, tripItinerarySection, tripCreateSection]);
    reorderChildren(notificationsScreen, [notificationsHeader, notificationCenterSection, notificationCreateSection]);
    reorderChildren(profileScreen, [profileHeader, profileBudgetSection, profileSavedSection, profileAuthSection]);
    reorderChildren(agentScreen, [agentHeader, agentSuggestionsSection, agentActionsSection, agentSummarySection, agentHeroSection, agentChatSection]);
    return;
  }

  if (version === "concept-b") {
    reorderChildren(homeScreen, [homeHero, homeUtilitySection, homeBrowseSection, metricStrip, destinationList]);
    reorderChildren(tripsScreen, [tripsHeader, tripCreateSection, tripItinerarySection]);
    reorderChildren(notificationsScreen, [notificationsHeader, notificationCreateSection, notificationCenterSection]);
    reorderChildren(profileScreen, [profileSavedSection, profileHeader, profileBudgetSection, profileAuthSection]);
    reorderChildren(agentScreen, [agentHeader, agentSummarySection, agentHeroSection, agentChatSection, agentSuggestionsSection, agentActionsSection]);
    return;
  }

  reorderChildren(homeScreen, [homeHero, metricStrip, homeBrowseSection, destinationList]);
  reorderChildren(tripsScreen, [tripsHeader, tripCreateSection, tripItinerarySection]);
  reorderChildren(notificationsScreen, [notificationsHeader, notificationCreateSection, notificationCenterSection]);
  reorderChildren(profileScreen, [profileHeader, profileAuthSection, profileSavedSection, profileBudgetSection]);
  reorderChildren(agentScreen, [agentHeader, agentHeroSection, agentSummarySection, agentSuggestionsSection, agentActionsSection, agentChatSection]);
}

function updateInfoPanels(tab) {
  const versionPanels = designNotes[state.designVersion]?.[tab] || { left: [], right: [] };
  infoRailLeft.innerHTML = versionPanels.left.map(renderInfoPanel).join("");
  infoRailRight.innerHTML = versionPanels.right.map(renderInfoPanel).join("");
  infoRailLeft.classList.toggle("is-empty", !versionPanels.left.length);
  infoRailRight.classList.toggle("is-empty", !versionPanels.right.length);
}

function setDesignVersion(version) {
  state.designVersion = version;
  document.body.setAttribute("data-design-version", version);
  designChips.forEach((button) => {
    button.classList.toggle("is-active", button.dataset.designVersion === version);
  });
  applyScreenLayouts(version);
  renderDestinations();
  renderBookmarks();
  renderItinerary();
  renderNotifications();
  renderAgent();
  persistDesignVersion();
  updateInfoPanels(state.activeTab);
}

function switchTab(tab) {
  state.activeTab = tab;
  document.querySelectorAll(".screen").forEach((screen) => {
    screen.classList.toggle("is-active", screen.dataset.screen === tab);
  });
  document.querySelectorAll(".tab-item").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === tab);
  });
  updateInfoPanels(tab);
}

function getBudgetSnapshot() {
  const travelers = Number(document.getElementById("travelers").value) || 1;
  const tripDays = Number(document.getElementById("tripDays").value) || 1;
  const transportCost = Number(document.getElementById("transportCost").value) || 0;
  const hotelPerNight = Number(document.getElementById("hotelPerNight").value) || 0;
  const foodPerDay = Number(document.getElementById("foodPerDay").value) || 0;
  const activityCost = Number(document.getElementById("activityCost").value) || 0;
  const miscCost = Number(document.getElementById("miscCost").value) || 0;
  const hotelTotal = hotelPerNight * Math.max(tripDays - 1, 1);
  const foodTotal = foodPerDay * tripDays;
  const total = transportCost + hotelTotal + foodTotal + activityCost + miscCost;
  const perPerson = total / travelers;
  return { travelers, tripDays, transportCost, hotelTotal, foodTotal, activityCost, miscCost, total, perPerson };
}

function getUpcomingTrip() {
  if (!state.itinerary.length) {
    return null;
  }
  sortItinerary();
  return state.itinerary[0];
}

function getUniqueDestinations() {
  return [...new Set(state.itinerary.map((item) => item.destinationId))];
}

function getDateGroups() {
  const groups = new Map();
  state.itinerary.forEach((item) => {
    groups.set(item.date, (groups.get(item.date) || 0) + 1);
  });
  return [...groups.entries()].sort((a, b) => a[0].localeCompare(b[0]));
}

function getNotificationTitle(item) {
  if (item.kind === "saved") {
    return t("notifications.savedDestination", { destination: getDestinationName(item.destinationId) });
  }
  if (item.kind === "itinerary") {
    return t("notifications.itineraryEntry", {
      destination: getDestinationName(item.destinationId),
      activity: item.activity
    });
  }
  if (item.kind === "transferCheck") {
    return t("notifications.transferCheck");
  }
  if (item.kind === "finalCheck") {
    return t("notifications.finalCheck");
  }
  if (item.kind === "passportCheck") {
    return t("notifications.passportCheck");
  }
  return item.title;
}

function renderAuth() {
  if (state.auth.loggedIn) {
    profileAvatar.textContent = getInitials(state.auth.name);
    profileName.textContent = state.auth.name;
    profileSubtitle.textContent = t("status.loggedIn");
    authStatusLabel.textContent = t("status.loggedIn");
    authPanel.innerHTML = `
      <div class="auth-user-card">
        <div class="auth-user-meta">
          <div class="auth-avatar">${getInitials(state.auth.name)}</div>
          <div>
            <h3>${state.auth.name}</h3>
            <p>${state.auth.account}</p>
          </div>
        </div>
        <div class="button-row">
          <button class="ghost-button" type="button" id="logoutButton">${t("buttons.logout")}</button>
        </div>
      </div>
    `;
    document.getElementById("logoutButton").addEventListener("click", () => {
      state.auth = { loggedIn: false, name: "", account: "", loginAt: 0 };
      persistAuthState();
      renderAuth();
      showToast(t("auth.logoutSuccess"));
    });
    return;
  }

  profileAvatar.textContent = "TG";
  profileName.textContent = t("page.profileTitle");
  profileSubtitle.textContent = t("status.loggedOut");
  authStatusLabel.textContent = t("status.loggedOut");
  authPanel.innerHTML = `
    <div class="auth-card">
      <form id="authForm" class="stack-form">
        <label>
          <span>${t("labels.account")}</span>
          <input id="authAccount" type="text" placeholder="${t("placeholders.account")}" required>
        </label>
        <label>
          <span>${t("labels.password")}</span>
          <input id="authPassword" type="password" placeholder="${t("placeholders.password")}" required>
        </label>
        <button class="primary-button" type="submit">${t("buttons.login")}</button>
      </form>
    </div>
  `;
  document.getElementById("authForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const account = document.getElementById("authAccount").value.trim();
    const password = document.getElementById("authPassword").value.trim();
    if (!account || !password) {
      showToast(t("auth.missingFields"));
      return;
    }
    if (password.length < 4) {
      showToast(t("auth.shortPassword"));
      return;
    }
    state.auth = { loggedIn: true, name: account, account, loginAt: Date.now() };
    persistAuthState();
    renderAuth();
    showToast(t("auth.loginSuccess"));
  });
}

function buildAgentInsights() {
  const budget = getBudgetSnapshot();
  const upcomingTrip = getUpcomingTrip();
  const uniqueDestinations = getUniqueDestinations();
  const dateGroups = getDateGroups();
  const insights = [];

  if (!state.itinerary.length) {
    insights.push({
      title: t("agent.insightNoTripTitle"),
      body: t("agent.insightNoTripBody"),
      level: "warn"
    });
  } else {
    const firstTime = new Date(upcomingTrip.date + "T" + upcomingTrip.time);
    const daysToGo = Math.ceil((firstTime.getTime() - Date.now()) / 86400000);
    if (daysToGo <= 3) {
      insights.push({ title: t("agent.insightSoonTitle"), body: t("agent.insightSoonBody"), level: "warn" });
    } else if (daysToGo <= 14) {
      insights.push({ title: t("agent.insightPrepTitle"), body: t("agent.insightPrepBody"), level: "good" });
    }
    if (state.itinerary.length === 1) {
      insights.push({ title: t("agent.insightSparseTitle"), body: t("agent.insightSparseBody"), level: "warn" });
    }
    const thinDays = dateGroups.filter((group) => group[1] < 2);
    if (thinDays.length) {
      insights.push({
        title: t("agent.insightThinDaysTitle"),
        body: t("agent.insightThinDaysBody", { count: thinDays.length }),
        level: "normal"
      });
    }
    if (uniqueDestinations.length >= 2) {
      insights.push({
        title: t("agent.insightTransferTitle"),
        body: t("agent.insightTransferBody", { count: uniqueDestinations.length }),
        level: "normal"
      });
    }
    const earlyItems = state.itinerary.filter((item) => item.time <= "08:00");
    if (earlyItems.length) {
      insights.push({ title: t("agent.insightEarlyTitle"), body: t("agent.insightEarlyBody"), level: "normal" });
    }
  }

  if (budget.perPerson > 5000) {
    insights.push({
      title: t("agent.insightBudgetHighTitle"),
      body: t("agent.insightBudgetHighBody", { budget: formatCurrency(budget.perPerson) }),
      level: "warn"
    });
  } else if (budget.perPerson > 0) {
    insights.push({
      title: t("agent.insightBudgetClearTitle"),
      body: t("agent.insightBudgetClearBody", { budget: formatCurrency(budget.perPerson) }),
      level: "good"
    });
  }

  if (!state.notifications.length) {
    insights.push({ title: t("agent.insightNoReminderTitle"), body: t("agent.insightNoReminderBody"), level: "warn" });
  } else if (state.notifications.length < 2) {
    insights.push({ title: t("agent.insightFewReminderTitle"), body: t("agent.insightFewReminderBody"), level: "normal" });
  }

  if (state.bookmarks.size > state.itinerary.length) {
    insights.push({
      title: t("agent.insightSavedMoreTitle"),
      body: t("agent.insightSavedMoreBody", { count: state.bookmarks.size }),
      level: "normal"
    });
  }

  if (!insights.length) {
    insights.push({ title: t("agent.insightHealthyTitle"), body: t("agent.insightHealthyBody"), level: "good" });
  }

  return insights.slice(0, 6);
}

function renderAgent() {
  const budget = getBudgetSnapshot();
  const upcomingTrip = getUpcomingTrip();
  const uniqueDestinations = getUniqueDestinations();
  const insights = buildAgentInsights();

  if (!state.itinerary.length) {
    agentTitle.textContent = t("agent.noTripTitle");
    agentSubtitle.textContent = t("agent.noTripSubtitle");
  } else {
    agentTitle.textContent = t("agent.recognizedTitle");
    agentSubtitle.textContent = t("agent.recognizedSubtitle", {
      destination: getDestinationName(upcomingTrip.destinationId),
      time: formatDateTime(upcomingTrip.date, upcomingTrip.time)
    });
  }

  agentConfidence.textContent = t("counts.plansRecognized", { count: state.itinerary.length });
  agentSummary.innerHTML = `
    <div class="summary-chip">${t("summary.destination")} <strong>${uniqueDestinations.length || 0}</strong></div>
    <div class="summary-chip">${t("summary.nextDeparture")} <strong>${upcomingTrip ? formatDateTime(upcomingTrip.date, upcomingTrip.time) : t("summary.notScheduled")}</strong></div>
    <div class="summary-chip">${t("summary.perPersonBudget")} <strong>${budget.perPerson > 0 ? formatCurrency(budget.perPerson) : formatCurrency(0)}</strong></div>
    <div class="summary-chip">${t("summary.reminders")} <strong>${state.notifications.length}</strong></div>
  `;

  agentInsightList.innerHTML = "";
  insights.forEach((insight) => {
    const card = document.createElement("article");
    card.className = "agent-card agent-card-" + state.designVersion;
    const levelClass = insight.level === "warn" ? "warn" : insight.level === "good" ? "good" : "";
    const levelText = insight.level === "warn" ? t("agent.levelWarn") : insight.level === "good" ? t("agent.levelGood") : t("agent.levelNormal");
    if (state.designVersion === "concept-a") {
      card.innerHTML = `
        <div class="agent-card-body">
          <span class="row-label">${levelText}</span>
          <h3>${insight.title}</h3>
          <p>${insight.body}</p>
        </div>
      `;
    } else if (state.designVersion === "concept-b") {
      card.innerHTML = `
        <div class="agent-card-body">
          <div class="item-top">
            <div>
              <span class="row-label">AI Note</span>
              <h3>${insight.title}</h3>
            </div>
            <span class="agent-level ${levelClass}">${levelText}</span>
          </div>
          <div class="detail-block">${insight.body}</div>
        </div>
      `;
    } else {
      card.innerHTML = `
        <div class="agent-card-body">
          <div class="item-top">
            <h3>${insight.title}</h3>
            <span class="agent-level ${levelClass}">${levelText}</span>
          </div>
          <p>${insight.body}</p>
        </div>
      `;
    }
    agentInsightList.appendChild(card);
  });

  if (state.agentChatHistory.length === 1 && state.agentChatHistory[0].role === "agent") {
    state.agentChatHistory = [];
    renderAgentChat();
  }
}

function addAgentMessage(role, text) {
  state.agentChatHistory.push({
    id: crypto.randomUUID(),
    role,
    text,
    time: getTimeLabel()
  });
}

function ensureAgentGreeting() {
  if (state.agentChatHistory.length) {
    return;
  }
  const upcomingTrip = getUpcomingTrip();
  const budget = getBudgetSnapshot();
  const opening = upcomingTrip
    ? t("agent.greetingWithTrip", {
        destination: getDestinationName(upcomingTrip.destinationId),
        time: formatDateTime(upcomingTrip.date, upcomingTrip.time),
        budget: formatCurrency(budget.perPerson)
      })
    : t("agent.greetingNoTrip");
  addAgentMessage("agent", opening);
}

function renderAgentChat() {
  ensureAgentGreeting();
  agentChatMessages.innerHTML = "";
  state.agentChatHistory.forEach((message) => {
    const bubble = document.createElement("article");
    bubble.className = "chat-bubble " + message.role;
    const header = document.createElement("div");
    header.className = "chat-bubble-header";
    const label = document.createElement("span");
    label.textContent = message.role === "agent" ? t("agent.chatAgent") : t("agent.chatUser");
    const time = document.createElement("span");
    time.textContent = message.time;
    const content = document.createElement("p");
    content.textContent = message.text;
    header.appendChild(label);
    header.appendChild(time);
    bubble.appendChild(header);
    bubble.appendChild(content);
    agentChatMessages.appendChild(bubble);
  });
  agentChatMessages.scrollTop = agentChatMessages.scrollHeight;
}

function includesAny(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

function generateAgentReply(question) {
  const text = question.trim().toLowerCase();
  const budget = getBudgetSnapshot();
  const upcomingTrip = getUpcomingTrip();
  const uniqueDestinations = getUniqueDestinations();
  const dateGroups = getDateGroups();
  const sparseDays = dateGroups.filter((group) => group[1] < 2).length;

  if (!state.itinerary.length) {
    return t("agent.replyNoTrip");
  }

  if (includesAny(text, ["budget", "cost", "expensive", "save", "预算", "花费", "贵", "省"])) {
    return budget.perPerson > 5000
      ? t("agent.replyBudgetHigh", { budget: formatCurrency(budget.perPerson) })
      : t("agent.replyBudgetOkay", { budget: formatCurrency(budget.perPerson) });
  }

  if (includesAny(text, ["packed", "tight", "rush", "reasonable", "pace", "赶", "紧", "合理", "顺"])) {
    if (uniqueDestinations.length >= 2) {
      return t("agent.replyPaceTransfer", { count: uniqueDestinations.length });
    }
    if (sparseDays > 0) {
      return t("agent.replyPaceLight", { count: sparseDays });
    }
    return t("agent.replyPaceSteady");
  }

  if (includesAny(text, ["reminder", "notification", "forget", "prepare", "提醒", "通知", "忘", "准备"])) {
    if (state.notifications.length < 2) {
      return t("agent.replyReminderFew");
    }
    return t("agent.replyReminderEnough", { count: state.notifications.length });
  }

  if (includesAny(text, ["save", "saved", "destination", "choose", "收藏", "目的地", "选"])) {
    if (state.bookmarks.size > state.itinerary.length) {
      return t("agent.replySavedMore", { count: state.bookmarks.size });
    }
    return t("agent.replySavedTight");
  }

  if (includesAny(text, ["days", "plan", "arrange", "play", "几天", "安排", "怎么玩"])) {
    return t("agent.replyDays", {
      days: budget.tripDays,
      destination: getDestinationName(upcomingTrip.destinationId)
    });
  }

  return t("agent.replyGeneral", {
    destination: getDestinationName(upcomingTrip.destinationId),
    time: formatDateTime(upcomingTrip.date, upcomingTrip.time),
    budget: formatCurrency(budget.perPerson)
  });
}

function getCategories() {
  return ["all", ...new Set(destinations.map((item) => item.category))];
}

function renderFilters() {
  filterRow.innerHTML = "";
  getCategories().forEach((category) => {
    const button = document.createElement("button");
    button.className = "filter-chip" + (state.activeFilter === category ? " is-active" : "");
    button.type = "button";
    button.textContent = t("filters." + category);
    button.addEventListener("click", () => {
      state.activeFilter = category;
      renderFilters();
      renderDestinations();
    });
    filterRow.appendChild(button);
  });
}

function getSearchHaystack(item) {
  return [
    item.name.en,
    item.name.zh,
    item.country.en,
    item.country.zh,
    item.summary.en,
    item.summary.zh,
    item.tags.en.join(" "),
    item.tags.zh.join(" "),
    t("filters." + item.category)
  ].join(" ").toLowerCase();
}

function getFilteredDestinations() {
  const term = state.searchTerm.trim().toLowerCase();
  return destinations.filter((item) => {
    const matchesFilter = state.activeFilter === "all" || item.category === state.activeFilter;
    return matchesFilter && (!term || getSearchHaystack(item).includes(term));
  });
}

function getDestinationCardMarkup(item, isSaved) {
  const imageMarkup = item.image
    ? `<div class="image-slot has-image"><img src="${item.image}" alt="${localize(item.name)}"></div>`
    : `<div class="image-slot">${state.language === "zh" ? "图片待补" : "Image pending"}<br>${localize(item.name)}</div>`;

  if (state.designVersion === "concept-a") {
    return `
      <div class="destination-shell destination-shell-a">
        <div class="destination-media">${imageMarkup}</div>
        <div class="card-copy">
          <div class="card-label-row">
            <span class="mini-label">${t("filters." + item.category)}</span>
            <span class="status-pill">★ ${item.rating}</span>
          </div>
          <h3>${localize(item.name)}</h3>
          <p>${localize(item.country)}</p>
          <div class="meta-inline">
            <span>${localize(item.season)}</span>
            <span>${localize(item.budget)}</span>
          </div>
          <p>${localize(item.summary)}</p>
          <div class="card-actions compact-actions">
            <button class="ghost-button" type="button" data-plan="${item.id}">${t("buttons.addToPlan")}</button>
            <button class="secondary-button ${isSaved ? "is-saved" : ""}" type="button" data-bookmark="${item.id}">
              ${isSaved ? t("buttons.saved") : t("buttons.save")}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (state.designVersion === "concept-b") {
    return `
      <div class="destination-shell destination-shell-b">
        <div class="card-copy">
          <div class="card-label-row">
            <span class="mini-label">${localize(item.budget)}</span>
            <span class="mini-label">${localize(item.season)}</span>
          </div>
          <h3>${localize(item.name)}</h3>
          <p>${localize(item.country)}</p>
          <p>${localize(item.summary)}</p>
          <div class="tag-row alt-tag-row">
            <span class="tag">${t("filters." + item.category)}</span>
            <span class="tag">★ ${item.rating}</span>
          </div>
        </div>
        <div class="destination-media">${imageMarkup}</div>
        <div class="card-actions split-actions">
          <button class="primary-button" type="button" data-plan="${item.id}">${t("buttons.addToPlan")}</button>
          <button class="ghost-button ${isSaved ? "is-saved" : ""}" type="button" data-bookmark="${item.id}">
            ${isSaved ? t("buttons.saved") : t("buttons.save")}
          </button>
        </div>
      </div>
    `;
  }

  return `
    ${imageMarkup}
    <div class="card-copy">
      <div class="item-top">
        <div>
          <h3>${localize(item.name)}</h3>
          <p>${localize(item.country)}</p>
        </div>
        <span class="status-pill">★ ${item.rating}</span>
      </div>
      <div class="tag-row">
        <span class="tag">${t("filters." + item.category)}</span>
        <span class="tag">${localize(item.season)}</span>
        <span class="tag">${localize(item.budget)}</span>
      </div>
      <p>${localize(item.summary)}</p>
      <div class="card-actions">
        <button class="primary-button" type="button" data-plan="${item.id}">${t("buttons.addToPlan")}</button>
        <button class="secondary-button ${isSaved ? "is-saved" : ""}" type="button" data-bookmark="${item.id}">
          ${isSaved ? t("buttons.saved") : t("buttons.save")}
        </button>
      </div>
    </div>
  `;
}

function renderDestinations() {
  const filtered = getFilteredDestinations();
  resultCount.textContent = t("counts.results", { count: filtered.length });
  destinationList.innerHTML = "";

  if (!filtered.length) {
    destinationList.innerHTML = `<div class="empty-state">${t("empty.destinations")}</div>`;
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "destination-card destination-card-" + state.designVersion;
    const isSaved = state.bookmarks.has(item.id);
    card.innerHTML = getDestinationCardMarkup(item, isSaved);
    destinationList.appendChild(card);
  });
}

function renderPlanOptions() {
  planDestination.innerHTML = destinations
    .map((item) => `<option value="${item.id}">${localize(item.name)}</option>`)
    .join("");
}

function sortItinerary() {
  state.itinerary.sort((a, b) => new Date(a.date + "T" + a.time) - new Date(b.date + "T" + b.time));
}

function renderItinerary() {
  sortItinerary();
  itineraryList.innerHTML = "";

  if (!state.itinerary.length) {
    itineraryList.innerHTML = `<div class="empty-state">${t("empty.itinerary")}</div>`;
    nextTripLabel.textContent = t("status.noTrip");
    return;
  }

  const nextTrip = state.itinerary[0];
  nextTripLabel.textContent = `${getDestinationName(nextTrip.destinationId)} · ${formatDateTime(nextTrip.date, nextTrip.time)}`;

  state.itinerary.forEach((item) => {
    const row = document.createElement("article");
    row.className = "trip-item trip-item-" + state.designVersion;
    if (state.designVersion === "concept-a") {
      row.innerHTML = `
        <div class="item-copy">
          <span class="row-label">${formatDateTime(item.date, item.time)}</span>
          <h3>${item.activity}</h3>
          <p>${getDestinationName(item.destinationId)}</p>
          <p>${item.note || "-"}</p>
        </div>
        <div class="item-actions compact-actions">
          <button class="ghost-button" type="button" data-remove-plan="${item.id}">${t("buttons.delete")}</button>
        </div>
      `;
    } else if (state.designVersion === "concept-b") {
      row.innerHTML = `
        <div class="item-copy">
          <div class="item-top">
            <div>
              <span class="row-label">${getDestinationName(item.destinationId)}</span>
              <h3>${item.activity}</h3>
            </div>
            <span class="status-pill">${formatDateTime(item.date, item.time)}</span>
          </div>
          <div class="detail-block">${item.note || "-"}</div>
        </div>
        <div class="item-actions">
          <button class="ghost-button" type="button" data-remove-plan="${item.id}">${t("buttons.delete")}</button>
        </div>
      `;
    } else {
      row.innerHTML = `
        <div class="item-copy">
          <div class="item-top">
            <div>
              <h3>${item.activity}</h3>
              <p>${getDestinationName(item.destinationId)}</p>
            </div>
            <span class="status-pill">${formatDateTime(item.date, item.time)}</span>
          </div>
          <p>${item.note || "-"}</p>
        </div>
        <div class="item-actions">
          <button class="ghost-button" type="button" data-remove-plan="${item.id}">${t("buttons.delete")}</button>
        </div>
      `;
    }
    itineraryList.appendChild(row);
  });
}

function renderBookmarks() {
  const items = destinations.filter((item) => state.bookmarks.has(item.id));
  bookmarkList.innerHTML = "";

  if (!items.length) {
    bookmarkList.innerHTML = `<div class="empty-state">${t("empty.bookmarks")}</div>`;
    return;
  }

  items.forEach((item) => {
    const row = document.createElement("article");
    row.className = "bookmark-item bookmark-item-" + state.designVersion;
    if (state.designVersion === "concept-a") {
      row.innerHTML = `
        <div class="item-copy">
          <span class="row-label">${t("filters." + item.category)}</span>
          <h3>${localize(item.name)}</h3>
          <p>${localize(item.country)}</p>
          <div class="meta-inline">
            <span>${localize(item.budget)}</span>
            <span>${localize(item.season)}</span>
          </div>
          <div class="bookmark-actions compact-actions">
            <button class="ghost-button" type="button" data-plan="${item.id}">${t("buttons.useForPlan")}</button>
            <button class="ghost-button" type="button" data-bookmark="${item.id}">${t("buttons.removeSaved")}</button>
          </div>
        </div>
      `;
    } else if (state.designVersion === "concept-b") {
      row.innerHTML = `
        <div class="item-copy">
          <div class="item-top">
            <div>
              <span class="row-label">${localize(item.budget)}</span>
              <h3>${localize(item.name)}</h3>
            </div>
            <span class="status-pill">${t("filters." + item.category)}</span>
          </div>
          <div class="detail-block">${localize(item.summary)}</div>
          <div class="bookmark-actions">
            <button class="primary-button" type="button" data-plan="${item.id}">${t("buttons.useForPlan")}</button>
            <button class="ghost-button" type="button" data-bookmark="${item.id}">${t("buttons.removeSaved")}</button>
          </div>
        </div>
      `;
    } else {
      row.innerHTML = `
        <div class="item-copy">
          <div class="item-top">
            <div>
              <h3>${localize(item.name)}</h3>
              <p>${localize(item.country)} · ${t("filters." + item.category)}</p>
            </div>
            <span class="status-pill">${localize(item.budget)}</span>
          </div>
          <p>${localize(item.summary)}</p>
          <div class="bookmark-actions">
            <button class="primary-button" type="button" data-plan="${item.id}">${t("buttons.useForPlan")}</button>
            <button class="ghost-button" type="button" data-bookmark="${item.id}">${t("buttons.removeSaved")}</button>
          </div>
        </div>
      `;
    }
    bookmarkList.appendChild(row);
  });
}

function renderNotifications() {
  state.notifications.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  notificationList.innerHTML = "";
  notificationCount.textContent = t("counts.items", { count: state.notifications.length });

  if (!state.notifications.length) {
    notificationList.innerHTML = `<div class="empty-state">${t("empty.notifications")}</div>`;
    return;
  }

  state.notifications.forEach((item) => {
    const row = document.createElement("article");
    row.className = "notice-item notice-item-" + state.designVersion;
    if (state.designVersion === "concept-a") {
      row.innerHTML = `
        <div class="item-copy">
          <span class="row-label">${getNotificationTypeLabel(item.type)}</span>
          <h3>${getNotificationTitle(item)}</h3>
          <p>${formatDateTime(item.date, item.time)}</p>
        </div>
        <div class="item-actions compact-actions">
          <button class="ghost-button" type="button" data-remove-notification="${item.id}">${t("buttons.delete")}</button>
        </div>
      `;
    } else if (state.designVersion === "concept-b") {
      row.innerHTML = `
        <div class="item-copy">
          <div class="item-top">
            <div>
              <span class="row-label">${formatDateTime(item.date, item.time)}</span>
              <h3>${getNotificationTitle(item)}</h3>
            </div>
            <span class="status-pill">${getNotificationTypeLabel(item.type)}</span>
          </div>
        </div>
        <div class="item-actions">
          <button class="ghost-button" type="button" data-remove-notification="${item.id}">${t("buttons.delete")}</button>
        </div>
      `;
    } else {
      row.innerHTML = `
        <div class="item-copy">
          <div class="item-top">
            <div>
              <h3>${getNotificationTitle(item)}</h3>
              <p>${getNotificationTypeLabel(item.type)}</p>
            </div>
            <span class="status-pill">${formatDateTime(item.date, item.time)}</span>
          </div>
        </div>
        <div class="item-actions">
          <button class="ghost-button" type="button" data-remove-notification="${item.id}">${t("buttons.delete")}</button>
        </div>
      `;
    }
    notificationList.appendChild(row);
  });
}

function updateCounters() {
  destinationCount.textContent = destinations.length;
  savedCount.textContent = state.bookmarks.size;
  planCount.textContent = state.itinerary.length;
}

function calculateBudget() {
  const budget = getBudgetSnapshot();
  budgetTotal.textContent = formatCurrency(budget.total);
  budgetPerPerson.textContent = formatCurrency(budget.perPerson);
  budgetTotalLabel.textContent = formatCurrency(budget.total);
  budgetBreakdown.innerHTML = `
    <div class="budget-line"><span>${t("budget.transport")}</span><strong>${formatCurrency(budget.transportCost)}</strong></div>
    <div class="budget-line"><span>${t("budget.hotel")}</span><strong>${formatCurrency(budget.hotelTotal)}</strong></div>
    <div class="budget-line"><span>${t("budget.food")}</span><strong>${formatCurrency(budget.foodTotal)}</strong></div>
    <div class="budget-line"><span>${t("budget.activities")}</span><strong>${formatCurrency(budget.activityCost)}</strong></div>
    <div class="budget-line"><span>${t("budget.misc")}</span><strong>${formatCurrency(budget.miscCost)}</strong></div>
  `;
  renderAgent();
}

function createNotification(date, time, type, payload = {}) {
  state.notifications.unshift({
    id: crypto.randomUUID(),
    date,
    time,
    type,
    createdAt: Date.now(),
    ...payload
  });
  renderNotifications();
  renderAgent();
}

function addPlanItem(item) {
  state.itinerary.push({ id: crypto.randomUUID(), ...item });
  renderItinerary();
  updateCounters();
  createNotification(item.date, item.time, "itinerary", {
    kind: "itinerary",
    destinationId: item.destinationId,
    activity: item.activity
  });
  renderAgent();
  showToast(t("prompts.planAdded"));
}

function toggleBookmark(id) {
  if (state.bookmarks.has(id)) {
    state.bookmarks.delete(id);
    showToast(t("prompts.savedRemoved"));
  } else {
    state.bookmarks.add(id);
    createNotification(toInputDate(new Date()), new Date().toTimeString().slice(0, 5), "saved", {
      kind: "saved",
      destinationId: id
    });
    showToast(t("prompts.savedAdded"));
  }
  renderDestinations();
  renderBookmarks();
  updateCounters();
  renderAgent();
}

function seedDates() {
  const now = new Date();
  todayLabel.textContent = new Intl.DateTimeFormat(getLocale(), {
    month: "numeric",
    day: "numeric",
    weekday: "short"
  }).format(now);
  const future = new Date(now);
  future.setDate(future.getDate() + 7);
  document.getElementById("planDate").value = toInputDate(future);
  document.getElementById("planTime").value = "09:30";
  document.getElementById("notifyDate").value = toInputDate(future);
  document.getElementById("notifyTime").value = "10:00";
}

function rerenderAll() {
  applyStaticTranslations();
  renderFilters();
  renderPlanOptions();
  renderDestinations();
  renderBookmarks();
  renderItinerary();
  renderNotifications();
  renderAuth();
  updateCounters();
  calculateBudget();
  seedDates();
  renderAgent();
  renderAgentChat();
}

function bindEvents() {
  languageSelect.addEventListener("change", (event) => {
    state.language = event.target.value === "zh" ? "zh" : "en";
    persistLanguage();
    rerenderAll();
  });

  designChips.forEach((button) => {
    button.addEventListener("click", () => setDesignVersion(button.dataset.designVersion));
  });

  searchInput.addEventListener("input", (event) => {
    state.searchTerm = event.target.value;
    renderDestinations();
  });

  document.querySelectorAll(".tab-item").forEach((button) => {
    button.addEventListener("click", () => switchTab(button.dataset.tab));
  });

  document.getElementById("planForm").addEventListener("submit", (event) => {
    event.preventDefault();
    addPlanItem({
      destinationId: Number(document.getElementById("planDestination").value),
      date: document.getElementById("planDate").value,
      time: document.getElementById("planTime").value,
      activity: document.getElementById("planActivity").value.trim(),
      note: document.getElementById("planNote").value.trim()
    });
    event.target.reset();
    renderPlanOptions();
    seedDates();
  });

  document.getElementById("smartPlanButton").addEventListener("click", () => {
    addPlanItem({
      destinationId: 6,
      date: document.getElementById("planDate").value,
      time: "17:30",
      activity: state.language === "zh" ? "海边日落晚餐" : "Sunset dinner by the beach",
      note: state.language === "zh" ? "建议提前预订靠海的位置。" : "Reserve a seaside table in advance."
    });
  });

  document.getElementById("notificationForm").addEventListener("submit", (event) => {
    event.preventDefault();
    createNotification(
      document.getElementById("notifyDate").value,
      document.getElementById("notifyTime").value,
      document.getElementById("notifyType").value,
      {
        kind: "custom",
        title: document.getElementById("notifyTitle").value.trim()
      }
    );
    event.target.reset();
    seedDates();
    showToast(t("prompts.reminderAdded"));
  });

  document.getElementById("seedNoticeButton").addEventListener("click", () => {
    createNotification(document.getElementById("notifyDate").value, "20:00", "prep", { kind: "transferCheck" });
    showToast(t("prompts.sampleReminder"));
  });

  document.getElementById("budgetForm").addEventListener("input", calculateBudget);

  agentChatForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = agentChatInput.value.trim();
    if (!question) {
      return;
    }
    addAgentMessage("user", question);
    addAgentMessage("agent", generateAgentReply(question));
    renderAgentChat();
    agentChatForm.reset();
  });

  document.addEventListener("click", (event) => {
    const planButton = event.target.closest("[data-plan]");
    if (planButton) {
      planDestination.value = String(planButton.dataset.plan);
      switchTab("trips");
      document.getElementById("planActivity").focus();
      showToast(t("prompts.carryDestination"));
    }

    const bookmarkButton = event.target.closest("[data-bookmark]");
    if (bookmarkButton) {
      toggleBookmark(Number(bookmarkButton.dataset.bookmark));
    }

    const removePlanButton = event.target.closest("[data-remove-plan]");
    if (removePlanButton) {
      state.itinerary = state.itinerary.filter((item) => item.id !== removePlanButton.dataset.removePlan);
      renderItinerary();
      updateCounters();
      renderAgent();
      showToast(t("prompts.planDeleted"));
    }

    const removeNoticeButton = event.target.closest("[data-remove-notification]");
    if (removeNoticeButton) {
      state.notifications = state.notifications.filter((item) => item.id !== removeNoticeButton.dataset.removeNotification);
      renderNotifications();
      renderAgent();
      showToast(t("prompts.reminderDeleted"));
    }

    const agentActionButton = event.target.closest("[data-agent-action]");
    if (agentActionButton) {
      if (agentActionButton.dataset.agentAction === "plan") {
        switchTab("trips");
        document.getElementById("planActivity").focus();
        showToast(t("prompts.goCompletePlan"));
      }
      if (agentActionButton.dataset.agentAction === "notify") {
        const upcomingTrip = getUpcomingTrip();
        const dateValue = upcomingTrip ? upcomingTrip.date : document.getElementById("notifyDate").value;
        createNotification(dateValue, "20:00", "prep", { kind: "finalCheck" });
        switchTab("notifications");
        showToast(t("prompts.agentReminderAdded"));
      }
    }
  });
}

function initialize() {
  applyStaticTranslations();
  renderPlanOptions();
  renderFilters();
  renderDestinations();
  renderBookmarks();
  renderItinerary();
  renderNotifications();
  renderAuth();
  updateCounters();
  calculateBudget();
  seedDates();
  renderAgent();
  renderAgentChat();
  setDesignVersion(state.designVersion);
  switchTab(state.activeTab);
  bindEvents();
}

initialize();
