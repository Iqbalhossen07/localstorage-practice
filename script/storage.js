// ১. পেজ লোড হলেই লোকাল স্টোরেজ থেকে ডাটা নিয়ে দেখাবে
const displayStoredData = () => {
  const cart = getDataFromLocalStorage();
  for (const title in cart) {
    const price = cart[title];
    displayData(title, price);
  }
};

// ২. ইনপুট থেকে ডাটা নিয়ে সেভ এবং ডিসপ্লে করা
const addToLocalStorage = () => {
  const productTitleInput = document.getElementById("product-title");
  const productPriceInput = document.getElementById("product-price");

  const title = productTitleInput.value;
  const price = productPriceInput.value;

  if (title === "" || price === "") {
    alert("Please fill in both fields!");
    return;
  }

  // স্ক্রিনে দেখাবে
  displayData(title, price);

  // লোকাল স্টোরেজে সেভ করবে
  saveDataToLocalStorage(title, price);

  // ইনপুট ফিল্ড খালি করা
  productTitleInput.value = "";
  productPriceInput.value = "";
};

// ৩. লোকাল স্টোরেজে অবজেক্ট আকারে ডাটা রাখা
const saveDataToLocalStorage = (title, price) => {
  const cart = getDataFromLocalStorage();
  cart[title] = price; // টাইটেলকে কি (key) ধরে প্রাইস সেভ করা
  const cartStringified = JSON.stringify(cart);
  localStorage.setItem("cart", cartStringified);
};

// ৪. লোকাল স্টোরেজ থেকে ডাটা গেট করা
const getDataFromLocalStorage = () => {
  let cart = {};
  const storedCart = localStorage.getItem("cart");
  if (storedCart) {
    cart = JSON.parse(storedCart);
  }
  return cart;
};

// ৫. UI-তে ডাটা দেখানোর ফাংশন
const displayData = (title, price) => {
  const storageContainer = document.getElementById("storage-container");
  const tr = document.createElement("tr");
  tr.className = "hover:bg-base-200 transition-colors border-b border-base-200";

  // সিরিয়াল নাম্বার ঠিক করার জন্য বর্তমান রো সংখ্যা গণনা
  const rowCount = storageContainer.children.length + 1;

  tr.innerHTML = `
        <th class="py-5">${rowCount < 10 ? "0" + rowCount : rowCount}</th>
        <td class="font-semibold">${title}</td>
        <td class="text-success font-bold">$${price}</td>
    `;
  storageContainer.appendChild(tr);
};

// ৬. স্টোরেজ ক্লিয়ার করা
const clearStorage = () => {
  localStorage.removeItem("cart");
  document.getElementById("storage-container").innerHTML = "";
};

// অ্যাপ স্টার্ট করার সময় আগের ডাটা লোড করা
displayStoredData();
