"use client";

import { useState } from "react";

type FlowState = "browse" | "menu" | "success";

const RESTAURANTS = [
  { id: "sakura", name: "Sakura Bowls", cuisine: "Japanese · 4.8★", dishes: [
    { name: "Salmon poke", price: 11.5 },
    { name: "Miso ramen", price: 9.0 },
    { name: "Edamame", price: 4.0 },
  ] },
  { id: "ember", name: "Ember Grill", cuisine: "Grill · 4.6★", dishes: [
    { name: "Chicken plate", price: 12.0 },
    { name: "Smoked ribs", price: 14.5 },
    { name: "Corn salad", price: 5.5 },
  ] },
] as const;

export function FoodieFlow() {
  const [state, setState] = useState<FlowState>("browse");
  const [restaurantId, setRestaurantId] = useState<string>(RESTAURANTS[0].id);
  const [cartCount, setCartCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const restaurant = RESTAURANTS.find((entry) => entry.id === restaurantId) ?? RESTAURANTS[0];

  const addDish = (price: number) => {
    setCartCount((count) => count + 1);
    setCartTotal((total) => Math.round((total + price) * 10) / 10);
  };

  return (
    <div className={`flow-phone flow-foodie is-${state}`}>
      <div className="flow-status"><span>9:41</span><span>▮▮▮ ◼</span></div>
      <div className="flow-body">
        {state === "browse" ? (
          <>
            <p className="flow-title">Foodie Flow</p>
            <p className="flow-hint">Browse → cart → checkout, with tested state.</p>
            {RESTAURANTS.map((entry) => (
              <button className="foodie-restaurant" type="button" key={entry.id} onClick={() => { setRestaurantId(entry.id); setState("menu"); }}>
                <strong>{entry.name}</strong>
                <span>{entry.cuisine}</span>
                <i aria-hidden="true">→</i>
              </button>
            ))}
          </>
        ) : null}

        {state === "menu" ? (
          <>
            <button className="foodie-back" type="button" onClick={() => setState("browse")}>← {restaurant.name}</button>
            <div className="foodie-menu">
              {restaurant.dishes.map((dish) => (
                <div className="foodie-dish" key={dish.name}>
                  <span>{dish.name}</span>
                  <small>${dish.price.toFixed(2)}</small>
                  <button type="button" aria-label={`Add ${dish.name}`} onClick={() => addDish(dish.price)}>+</button>
                </div>
              ))}
            </div>
            <div className={`foodie-cart ${cartCount > 0 ? "has-items" : ""}`}>
              <span>Cart · {cartCount} {cartCount === 1 ? "item" : "items"} · ${cartTotal.toFixed(2)}</span>
              <button type="button" disabled={cartCount === 0} onClick={() => setState("success")}>Checkout</button>
            </div>
          </>
        ) : null}

        {state === "success" ? (
          <>
            <p className="flow-logged"><span>✓</span> Order placed</p>
            <p className="flow-hint">{restaurant.name} · {cartCount} {cartCount === 1 ? "item" : "items"} · ${cartTotal.toFixed(2)}</p>
            <p className="flow-hint">Payment success, retry, and failure paths are unit tested.</p>
            <button className="flow-button" type="button" onClick={() => { setCartCount(0); setCartTotal(0); setState("browse"); }}>Order again</button>
          </>
        ) : null}
      </div>
    </div>
  );
}
