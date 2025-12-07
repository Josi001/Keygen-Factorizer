let btn = document.querySelector(".gen_keys");
let resetBtn = document.querySelector(".reset");

document.addEventListener("DOMContentLoaded", () => {
  btn.addEventListener("click", async () => {
    let primeType = document.getElementById("prime_type").value;
    let bits = parseInt(document.getElementById("bits").value);
    let plainText = document.getElementById("plaintext").value;

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/api/generate-and-analyze/",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            prime_type: primeType,
            bits: bits,
            test_message: plainText,
          }),
        }
      );

      const data = await response.json();

      //General result

      document.querySelector(".value").textContent = data.success;
      console.log(data.success);
      document.querySelector(".p_value").textContent = data.keys.primes.p;
      document.querySelector(".q_value").textContent = data.keys.primes.q;
      document.querySelector(".n_value").textContent = data.keys.public_key.n;
      document.querySelector(".phi_value").textContent =
        data.keys.metadata.bit_length;
      document.querySelector(".pub_value").textContent = data.keys.public_key.e;
      document.querySelector(".priv_value").textContent =
        data.keys.private_key.d;

      let fact = data.analysis.strength_analysis.factorization_attempts;
      let facts = data.analysis.strength_analysis.time_estimates;

      //Trial division
      document.querySelector(".tmethod_value").textContent = fact[0].method;
      document.querySelector(".tsuccess_value").textContent = fact[0].success;
      document.querySelector(".tRuntime_value").textContent =
        fact[0].time_taken;
      document.querySelector(".tAttempts_value").textContent = fact[0].attempts;
      if (fact[0].success === true) {
        document.querySelector(".t").style.visibility = "hidden";
      } else {
        document.querySelector(".estsec_value").textContent =
          facts.trial_division.estimated_seconds;
        document.querySelector(".estyears_value").textContent =
          facts.trial_division.estimated_years;
        document.querySelector(".estops_value").textContent =
          facts.trial_division.estimated_operations;
      }

      //Pollard's Rho
      document.querySelector(".pmethod_value").textContent = fact[1].method;
      document.querySelector(".psuccess_value").textContent = fact[1].success;
      document.querySelector(".pRuntime_value").textContent =
        fact[1].time_taken;
      document.querySelector(".pAttempts_value").textContent = fact[1].attempts;

      if (fact[1].success === true) {
        document.querySelector(".p").style.display = "hidden";
      } else {
        document.querySelector(".estpsec_value").textContent =
          facts.pollard_rho.estimated_seconds;
        document.querySelector(".estpyears_value").textContent =
          facts.pollard_rho.estimated_years;
        document.querySelector(".estpops_value").textContent =
          facts.pollard_rho.estimated_operations;
      }

      //Fermat's method
      document.querySelector(".fmethod_value").textContent = fact[2].method;
      document.querySelector(".fsuccess_value").textContent = fact[2].success;
      document.querySelector(".fRuntime_value").textContent =
        fact[2].time_taken;
      document.querySelector(".fAttempts_value").textContent = fact[2].attempts;

      if (fact[2].success === true) {
        document.querySelector(".f").style.visibility = "hidden";
      } else {
        document.querySelector(".estfsec_value").textContent =
          facts.quadratic_sieve.estimated_seconds;
        document.querySelector(".estfyears_value").textContent =
          facts.quadratic_sieve.estimated_years;
        document.querySelector(".estfops_value").textContent =
          facts.quadratic_sieve.estimated_operations;
      }
    } catch (error) {
      document.querySelector(".status_value").textContent =
        "Error: " + error.message;
    }
  });
});

resetBtn.addEventListener("click", () => {
  document.getElementById("prime_type").value = "";
  document.getElementById("bits").value = "";
  document.getElementById("plaintext").value = "";
  document.querySelector(".value").textContent = "";
  document.querySelector(".p_value").textContent = "";
  document.querySelector(".q_value").textContent = "";
  document.querySelector(".n_value").textContent = "";
  document.querySelector(".phi_value").textContent = "";
  document.querySelector(".tmethod_value").textContent = "";
  document.querySelector(".tsuccess_value").textContent = "";
  document.querySelector(".tRuntime_value").textContent = "";
  document.querySelector(".tAttempts_value").textContent = "";

  //Pollard's Rho
  document.querySelector(".pmethod_value").textContent = "";
  document.querySelector(".psuccess_value").textContent = "";
  document.querySelector(".pRuntime_value").textContent = "";
  document.querySelector(".pAttempts_value").textContent = "";

  //Fermat's method
  document.querySelector(".fmethod_value").textContent = "";
  document.querySelector(".fsuccess_value").textContent = "";
  document.querySelector(".fRuntime_value").textContent = "";
  document.querySelector(".fAttempts_value").textContent = "";
  document.querySelector(".estfsec_value").textContent = "";
  document.querySelector(".estfyears_value").textContent = "";
  document.querySelector(".estfops_value").textContent = "";
  document.querySelector(".estpsec_value").textContent = "";
  document.querySelector(".estpyears_value").textContent = "";
  document.querySelector(".estpops_value").textContent = "";
  document.querySelector(".estsec_value").textContent = "";
  document.querySelector(".estyears_value").textContent = "";
  document.querySelector(".estops_value").textContent = "";
  document.querySelector(".pub_value").textContent = "";
  document.querySelector(".priv_value").textContent = "";
});
