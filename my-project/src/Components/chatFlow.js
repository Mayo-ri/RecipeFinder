export const chatFlow = {
  start: {
    text: "Welcome to your Food Hub! Need help exploring the app features?",
    options: ["Yes", "No"],
    next: {
      Yes: "features",
      No: "end"
    }
  },
  features: {
    text: "Awesome! What would you like to know about?",
    options: ["Watchlist", "Login/Signup", "Review", "About Us", "Something Else"],
    next: {
      Watchlist: "watchlist_help",
      "Login/Signup": "auth_help",
      Review: "review_help",
      "About Us": "about_us",
      "Something Else": "other_help"
    }
  },
  watchlist_help: {
    text: "To add to your watchlist, click the ❤️ on a recipe card. To remove, click the red ❤️ again. Easy and quick!",
    options: ["Back", "Exit"],
    next: {
      Back: "features",
      Exit: "end"
    }
  },
  auth_help: {
    text: "Login via the top nav. New here? Use 'Sign Up'. ",
    options: ["Back", "Exit"],
    next: {
      Back: "features",
      Exit: "end"
    }
  },
  review_help: {
    text: "Loved a recipe? Scroll down and leave a review. Feedback helps others decide. Hope for your positive Review and prepare to Improve also.",
    options: ["Back", "Exit"],
    next: {
      Back: "features",
      Exit: "end"
    }
  },
  about_us: {
    text: "This app is your cozy corner for exploring, saving, and reviewing recipes. Built with love ❤️.",
    options: ["Back", "Exit"],
    next: {
      Back: "features",
      Exit: "end"
    }
  },
  other_help: {
    text: "For issues or suggestions, go to 'About Us' section to get our contant or drop us a message in Feedback. We're here to help!",
    options: ["Back", "Exit"],
    next: {
      Back: "features",
      Exit: "end"
    }
  },
  end: {
    text: "Thanks for visiting! Come back anytime. Enjoy your journey 💫",
    options: []
  }
};
