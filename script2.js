// Load balance from localStorage or start with 0
    let balance = parseFloat(localStorage.getItem("balance")) || 0;

    const depositAmountInput = document.getElementById("depositAmount");
    const withdrawAmountInput = document.getElementById("withdrawAmount");

    const depositBtn = document.getElementById("depositBtn");
    const withdrawBtn = document.getElementById("withdrawBtn");
    const logoutBtn = document.getElementById("logoutBtn");

    const depositBalance = document.getElementById("depositBalance");
    const withdrawBalance = document.getElementById("withdrawBalance");

    // Update both balance displays
    function updateBalances() {
      depositBalance.textContent = ``;
      withdrawBalance.textContent = ``;
      localStorage.setItem("balance", balance); // save to localStorage
    }

    // Deposit action
    depositBtn.addEventListener("click", () => {
      const amount = parseFloat(depositAmountInput.value);
      if (!isNaN(amount) && amount > 0) {
        balance += amount;
        updateBalances();
        alert(`Deposit successful! Added ${amount}. Current Balance: ${balance}`);
        depositAmountInput.value = ""; // clear input
      } else {
        alert("Enter a valid Deposit Amount!");
      }
    });

    // Withdraw action
    withdrawBtn.addEventListener("click", () => {
      const amount = parseFloat(withdrawAmountInput.value);
      if (!isNaN(amount) && amount > 0) {
        if (amount <= balance) {
          balance -= amount;
          updateBalances();
          alert(`Withdrawal successful!withdrew ${amount}. Current Balance: ${balance}`);
          withdrawAmountInput.value = ""; // clear input
        } else {
          alert("Insufficient funds!");
        }
      } else {
        alert("Enter a valid Withdraw Amount!");
      }
    });

    

    // Initial display
    updateBalances();