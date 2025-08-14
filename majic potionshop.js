// =============================================
// 🌟 The Magic Potion Shop - Beautiful Edition 🌟
// =============================================

// 🪄 1. Start the Game
let playerName = prompt("🧙 Welcome to the Magic Potion Shop! What's your name?");
let playerAge = parseInt(prompt("📅 How old are you?"));
let favoriteElement = prompt("✨ What's your favorite element? (fire, water, earth, air)").toLowerCase();

alert(`🎉 Welcome ${playerName}! At ${playerAge}, you're ready to master the powers of ${favoriteElement}!`);

let startTime = new Date(); // Track game start time

// 🧪 2. Stock Setup
let potions = ['Healing Potion', 'Mana Elixir', 'Invisibility Draft', 'Fire Resistance'];

let potionStock = {
    'Healing Potion': { quantity: 5, price: 10 },
    'Mana Elixir': { quantity: 3, price: 15 },
    'Invisibility Draft': { quantity: 2, price: 25 },
    'Fire Resistance': { quantity: 4, price: 20 }
};

let gold = 0;

// 📜 Magic Book (Bonus Feature)
let magicBook = {
    fireball: () => alert("🔥 You cast a fireball! The shop glows warmly."),
    healing: () => alert("💚 You cast a healing spell! Your energy is restored."),
    invisibility: () => alert("✨ You vanish into thin air for a moment."),
};

// Function to show potion menu nicely
function showPotionMenu() {
    return potions.map((p, i) => `${i + 1}. ${p} | Stock: ${potionStock[p].quantity} | Price: $${potionStock[p].price}`).join("\n");
}

// 🛒 3. Customer Orders
for (let i = 0; i < 3; i++) {
    let customer = prompt("👥 A customer is here! Serve them? (yes/no)").toLowerCase();
    if (customer === "yes") {
        let choice = prompt(`📜 Potion Menu:\n${showPotionMenu()}\nWhich potion would you like?`).toLowerCase();
        let foundPotion = potions.find(p => p.toLowerCase() === choice);

        if (foundPotion) {
            if (potionStock[foundPotion].quantity > 0) {
                potionStock[foundPotion].quantity--;
                gold += potionStock[foundPotion].price;
                alert(`✅ Sold 1 ${foundPotion}!`);
            } else {
                alert(`❌ ${foundPotion} is out of stock!`);
            }
        } else {
            alert("⚠ That potion doesn't exist!");
        }
    } else {
        alert("🚪 You let the customer go without buying anything.");
    }
}

// ⚗️ 4. Brewing Potions
function brewPotion(potionName, amount) {
    potionName = potionName.toLowerCase();
    let foundPotion = potions.find(p => p.toLowerCase() === potionName);
    if (foundPotion) {
        potionStock[foundPotion].quantity += amount;
        alert(`🧪 Brewed ${amount} ${foundPotion}(s)!`);
    } else {
        alert("⚠ That potion doesn't exist in your stock!");
    }
}

for (let i = 0; i < 2; i++) {
    let brewName = prompt("🧙 Which potion would you like to brew?");
    let brewAmount = parseInt(prompt("🔢 How many do you want to brew?"));
    brewPotion(brewName, brewAmount);
}

// 📖 5. Magic Book Spell
let spellChoice = prompt("📖 Cast a spell from the magic book? (fireball/healing/invisibility/none)").toLowerCase();
if (magicBook[spellChoice]) {
    magicBook[spellChoice]();
} else {
    alert("✨ No spell cast this time.");
}

// 📊 6. End of Day Report
alert("📊 End of Day Report:");
for (let potion in potionStock) {
    alert(`${potion}: ${potionStock[potion].quantity} left`);
}
alert(`💰 Total gold earned: $${gold}`);

// ⏳ Show time spent in shop
let endTime = new Date();
let timeSpent = Math.round((endTime - startTime) / 1000);
alert(`👏 Great job, ${playerName}! You spent ${timeSpent} seconds in the shop today.`);