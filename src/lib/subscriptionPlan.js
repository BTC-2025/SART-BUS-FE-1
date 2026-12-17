const STORAGE_KEY = 'sart_primary_subscription';

export const PRIMARY_PLANS = {
  dealer: {
    id: 'dealer',
    name: 'Dealer Starter',
    price: '₹1,499 / month',
    vehicleLimit: 15,
  },
  pro: {
    id: 'pro',
    name: 'Business Pro',
    price: '₹2,999 / month',
    vehicleLimit: 50,
  },
  enterprise: {
    id: 'enterprise',
    name: 'Enterprise Org',
    price: '₹5,999 / month',
    vehicleLimit: null, // Unlimited
  },
};

export function resolveVehicleLimit(plan) {
  if (!plan) return 0;
  if (plan.vehicleLimit === null) return null;
  if (typeof plan.vehicleLimit === 'number') return plan.vehicleLimit;
  const id = String(plan.id || '').toLowerCase();
  const price = String(plan.price || '');
  if (id === 'enterprise' || price.includes('5,999') || price.includes('5999')) return null;
  if (id === 'pro' || price.includes('2,999') || price.includes('2999')) return 50;
  if (id === 'dealer' || price.includes('1,499') || price.includes('1499')) return 15;
  return 50;
}

export function getActiveSubscription() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.active) return null;
    return {
      ...parsed,
      vehicleLimit: resolveVehicleLimit(parsed),
    };
  } catch {
    return null;
  }
}

export function saveActiveSubscription(plan) {
  if (typeof window === 'undefined') return null;
  const vehicleLimit = resolveVehicleLimit(plan);
  const record = {
    id: plan?.id || 'pro',
    name: plan?.name || 'Business Pro',
    price: plan?.price || '₹2,999 / month',
    vehicleLimit,
    active: true,
    paidAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(record));
    window.dispatchEvent(new CustomEvent('sart_subscription_updated', { detail: record }));
  } catch {
    // ignore storage errors
  }
  return record;
}

export function checkVehicleLimit(currentCount) {
  const sub = getActiveSubscription();
  if (!sub) {
    return {
      allowed: false,
      reason: 'no_plan',
      limit: 0,
      plan: null,
      message:
        'No active Primary Business subscription found. Please subscribe to a plan (₹1,499 for 15 vehicles, ₹2,999 for 50 vehicles, or ₹5,999 for unlimited vehicles) to add vehicles.',
    };
  }
  if (sub.vehicleLimit !== null && currentCount >= sub.vehicleLimit) {
    return {
      allowed: false,
      reason: 'limit_reached',
      limit: sub.vehicleLimit,
      plan: sub,
      message: `You have reached the ${sub.vehicleLimit}-vehicle limit on ${sub.name} (${sub.price}). Please upgrade to a higher subscription plan (such as Enterprise Org ₹5,999 / month) to add more vehicles.`,
    };
  }
  return {
    allowed: true,
    reason: null,
    limit: sub.vehicleLimit,
    plan: sub,
    message: '',
  };
}
