// Tracks whichever effect or computed function is currently executing
let activeSubscriber = null;

export function signal(initialValue) {
  let value = initialValue;
  const subscribers = new Set();

  return {
    get value() {
      // If a reactive function is currently running, subscribe it to this signal
      if (activeSubscriber) {
        subscribers.add(activeSubscriber);
      }
      return value;
    },
    set value(newValue) {
      if (Object.is(value, newValue)) return;
      value = newValue;
      console.log("subscribers:", ...subscribers);
      // Clone the Set to prevent infinite loops if an effect modifies dependencies
      [...subscribers].forEach((fn) => fn());
    }
  };
}

export function effect(fn) {
  const execute = () => {
    const prevSubscriber = activeSubscriber;
    activeSubscriber = execute; // Set this effect as the active listener
    try {
      fn();
    } finally {
      activeSubscriber = prevSubscriber; // Restore previous listener (supports nesting)
    }
  };

  execute(); // Run immediately to establish initial dependencies
}

export function computed(fn) {
  const derived = signal();
  // Re-run whenever any signal read inside fn() updates
  effect(() => {
    derived.value = fn();
  });
  
  return {
    get value() {
      return derived.value;
    }
  };
}
