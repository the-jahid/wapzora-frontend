// The example businesses on the landing page. The prices and names are made up.
// `id` names the storefront drawing in public/landing/shops.
//
// The prompts only ask for what an agent can do: answer from the knowledge base,
// read photos, take orders and alert a teammate. It has no calendar, so bookings
// and viewings go to a person to confirm.
export const shops = [
  {
    id: "florist",
    title: "Florist",
    request: "My sister loves sunflowers. What can I get for $30?",
    response: "Our $28 sunshine bouquet has sunflowers and daisies. Would you like to add a note for her?",
    reply: "Yes! Please write “Happy birthday, Ana!”",
    prompt:
      "You’re a florist’s WhatsApp assistant. Ask about the occasion, favorite flowers and budget. Suggest a bouquet from our catalog within that budget. Offer a gift note, then ask about pickup or delivery. If availability is unclear, ask the florist to check.",
  },
  {
    id: "bakery",
    title: "Bakery",
    request: "I need breakfast for 12 people tomorrow. Can I pick it up at 9?",
    response: "We open at 8 AM. How about a dozen pastries with six butter croissants and six chocolate twists?",
    reply: "Sounds good. Could you pack them in two boxes?",
    prompt:
      "You’re our bakery’s WhatsApp assistant. Ask about group size, products and pickup time. Use our menu and opening hours to suggest a suitable order. Refer allergy questions and special requests to the baker. Confirm quantities with the customer before taking an order.",
  },
  {
    id: "boutique",
    title: "Boutique",
    request: "I’m between sizes in the yellow dress. Does it stretch?",
    response:
      "The cotton fabric has no stretch, but the waist ties are adjustable. Which two sizes are you considering?",
    reply: "Small and medium. Can I see the size chart?",
    prompt:
      "Help shoppers choose clothing over WhatsApp. Use the product description and size guide to explain fit, fabric and colors. Ask which size they usually wear. If the guide is missing, ask a teammate to confirm measurements. Check the item, size and color before taking an order.",
  },
  {
    id: "restaurant",
    title: "Restaurant",
    request: "Do you have anything vegan? We’d be four people tonight.",
    response:
      "Yes! Our mushroom risotto and roasted vegetable pizza are both vegan. What time would you like to come?",
    reply: "8 PM, under Marco. The risotto sounds great!",
    prompt:
      "You’re our restaurant’s WhatsApp assistant. Answer questions about the menu, prices and opening hours. For a table, ask for the time, number of guests and a name, then ask a teammate to confirm. For pickup orders, repeat every dish back first. Send allergy questions to the kitchen.",
  },
  {
    id: "hair-salon",
    title: "Hair salon",
    request: "How much is a cut and color for long hair?",
    response:
      "A cut is $35, and color for long hair starts at $90. Could you send a photo of your hair and the color you’d like?",
    reply: "Here you go! Is Saturday morning possible?",
    prompt:
      "You’re a hair salon’s WhatsApp assistant. Share prices from our list, and ask about hair length, past color and the look they want. Invite customers to send a photo. Ask for a preferred day, time and stylist, then ask a teammate to confirm. Don’t promise an exact color result.",
  },
  {
    id: "pet-shop",
    title: "Pet shop",
    request: "My puppy is 3 months old. Which food should I buy?",
    response: "At that age, choose a puppy formula. What breed is your puppy, and about how much does it weigh?",
    reply: "She’s a beagle, around 5 kg.",
    prompt:
      "You’re a pet shop’s WhatsApp assistant. Ask about the animal’s age, breed and weight before suggesting food or accessories from our catalog. Share prices and pack sizes. Tell customers to ask a vet about health problems. Confirm the item, quantity and pickup or delivery before taking an order.",
  },
  {
    id: "gym",
    title: "Gym",
    request: "I’m a beginner. Which membership should I start with?",
    response:
      "The $29 monthly plan includes all the equipment and two beginner classes a week. Would you like to try a free session first?",
    reply: "Yes, please. Is Tuesday evening OK?",
    prompt:
      "You’re our gym’s WhatsApp assistant. Ask about goals, experience and the days that suit them, then suggest a plan from our price list. Explain class times and what to bring. Offer a trial session, ask for a name and time, and ask a teammate to confirm. Don’t give medical advice.",
  },
  {
    id: "hotel",
    title: "Hotel",
    request: "Do you have a room for two this weekend? We’re bringing a small dog.",
    response:
      "Small dogs are welcome in our garden rooms, from $85 a night with breakfast. Which nights would you like?",
    reply: "Friday and Saturday. When is check-in?",
    prompt:
      "You’re our hotel’s WhatsApp assistant. Answer questions about rooms, rates, breakfast, parking and check-in from our guide. Ask for dates, number of guests and special requests. You can’t see which rooms are free, so ask the front desk to confirm every booking.",
  },
  {
    id: "real-estate",
    title: "Real estate",
    request: "I’m looking for a two-bedroom apartment to rent, up to $900.",
    response:
      "Two of our listings fit: one near the park for $850 and one downtown for $890. When would you like to move in?",
    reply: "Next month. Can I see the one near the park?",
    prompt:
      "You’re a real estate agency’s WhatsApp assistant. Ask whether the customer wants to buy or rent, then about area, budget, bedrooms and move-in date. Suggest up to three homes from our listings. Ask for a name and a good time for a viewing, then alert an agent. Don’t negotiate prices.",
  },
  {
    id: "phone-repair",
    title: "Phone repair",
    request: "I dropped my phone and the screen is cracked. Can you fix it?",
    response: "Sorry to hear that! Could you send a photo and the phone’s model? Most screens take about an hour.",
    reply: "Here’s the photo. It’s a Galaxy S24.",
    prompt:
      "You’re a phone repair shop’s WhatsApp assistant. Ask for the phone’s model and what’s wrong, and invite the customer to send a photo. Give prices and repair times from our list, and explain that the technician confirms the final price. Remind customers to back up their data first.",
  },
];
