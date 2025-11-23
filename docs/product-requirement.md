# Product Requirement Document (PRD) – Lefa (Refined MVP)

| Project Name | Lefa (Lefa Cultura) |
| :--- | :--- |
| **Version** | 1.0 (Hybrid & Account Abstraction Focus) |
| **Target Audience** | Web2 Travelers (Non-Crypto Native) |
| **Core Tech** | Hybrid Web3 (Account Abstraction), Dynamic QR, Geolocation |

---

## 1. Executive Summary & Core Logic
Lefa is a "Travel-to-Earn" platform that uses blockchain technology to incentivize tourism distribution. To ensure mass adoption, we utilize **Account Abstraction (AA)** to hide the complexity of wallets.

**The Dual-Reward Mechanism:**
1.  **Macro-Reward (The Passport):** Collecting **NFT Badges (SBTs)** per Province/Region.
    *   *Value:* Status, unlocking Tiered Rewards (e.g., "Java Conqueror").
2.  **Micro-Reward (The Currency):** Completing local tasks to earn **LEFA Tokens (ERC-20)**.
    *   *Value:* Liquidity, exchangeable for immediate goods (coffee, souvenirs) or discounts.

---

## 2. User Experience: "The Invisible Web3"
We are targeting regular travelers. The word "Wallet," "Gas Fee," or "Private Key" must **never** appear in the main UI.

### 2.1 Onboarding (Account Abstraction)
*   **Social Login:** User signs up using Google/Apple ID.
*   **Backend Logic:** The system utilizes an Account Abstraction provider (e.g., Web3Auth, Privy, or ERC-4337 Smart Accounts) to spin up a non-custodial wallet linked to their email.
*   **Gas Sponsorship:** The platform (Lefa) acts as the "Paymaster," covering all gas fees for user transactions so the experience feels free and fast like a standard Web2 app.

### 2.2 Anti-Abuse System (KYC)
*   **Progressive KYC:**
    *   *Sign-up:* No KYC required (Low friction).
    *   *Earning:* No KYC required.
    *   **Redemption/Claiming High Value:** User must input **NIK (Citizen ID)** and verify phone number to prevent "Farm Accounts" from draining the reward pool.

---

## 3. Functional Requirements

### 3.1 The "Macro-Loop": Provincial NFT Collection
**Goal:** Encourage users to visit new regions (e.g., "Landing in West Sumatra").

| Feature | Logic / Flow | Verification Method |
| :--- | :--- | :--- |
| **Trigger** | User arrives at a major entry point (Airport/Harbor) or Iconic Landmark. | **Photo + Dynamic QR** |
| **User Action** | 1. Uploads Selfie/Photo at the location (e.g., Minangkabau Airport).<br>2. App stores photo as NFT Metadata (The "Memory"). | **The Verification Handshake:**<br>User shows photo to **Local Admin/Ranger**.<br>Ranger generates **One-Time QR** on *their* device.<br>User scans QR. |
| **Reward** | **Province NFT (SBT)** minted to user profile. | Smart Contract (SBT - Non-transferable). |
| **Milestones** | **Collection Strategy:** Instead of just 5/10/20, use **"Clusters"**:<br>1. *Java Explorer* (Visit 3 Java Provinces).<br>2. *Nusa Tenggara Mapper* (Bali + NTB + NTT).<br>3. *Archipelago Legend* (10+ Provinces). | System auto-detects holdings and unlocks "Grand Prize" claims (e.g., Free Flight Ticket). |

### 3.2 The "Micro-Loop": Local Missions & LEFA Tokens
**Goal:** Economic circulation within the destination (e.g., "Buy Coffee at Warung Bu Siti").

| Feature | Logic / Flow | Verification Method |
| :--- | :--- | :--- |
| **Trigger** | User selects a "Quest" on the map (e.g., "Taste Garut Coffee"). | **Proof of Action + Dynamic QR** |
| **User Action** | 1. User buys product/visits spot.<br>2. User uploads photo of the product/activity. | **The Merchant Handshake:**<br>Merchant (Admin access) checks the purchase.<br>Merchant shows **Dynamic QR** (Amount embedded).<br>User scans QR. |
| **Reward** | **LEFA Token (ERC-20)** transferred to user balance. | Smart Contract (ERC-20). |
| **Utility** | Tokens can be swapped immediately for: <br>- Local Souvenirs.<br>- Discounts on next purchase.<br>- Boosting XP. | In-app "Redeem" page triggers a backend burn or transfer function. |

---

## 4. Admin & Destination Management Portal
This is the "God Mode" for the Lefa Team and trusted Local Partners (Dinas Pariwisata / UMKM Owners).

### 4.1 Roles
1.  **Super Admin (Lefa):** Can add new Provinces, define Global Reward logic, ban users.
2.  **Local Ranger (Verifier):**
    *   Has "Generator Access."
    *   Can review User Photos physically.
    *   Can Generate Dynamic QRs (valid for 60 seconds) to authorize minting.
    *   *Metric:* "Successful Verifications" (Rangers are incentivized to verify correctly).

### 4.2 The QR Logic
To prevent cheating (users taking a photo of a static QR code and sharing it online):
*   **Dynamic Generation:** The QR code is generated on the Admin/Ranger's phone screen.
*   **Encryption:** The QR contains a signed payload `(Nonce + LocationID + Timestamp + RewardAmount)`.
*   **Validity:** The QR expires in 60 seconds.
*   **Geofence Check:** Even if scanned, the User App checks GPS. If the user scans a "Garut QR" while sitting in "Jakarta," the transaction fails.

---

## 5. Technical Architecture (Hybrid)

### 5.1 Database (Off-Chain)
*   **User Data:** Email, NIK (Encrypted), Name, Profile Photo.
*   **Photo Storage:** IPFS (for NFT metadata) or AWS S3 (for general proof storage to save costs during MVP).
*   **Quest State:** Active/Completed missions.

### 5.2 Blockchain (On-Chain) - The "Invisible" Layer
*   **Network:** Base, Optimism, or Polygon (Low fees).
*   **Wallet:** Smart Contract Wallet (ERC-4337) created via SDK (e.g., Coinbase SDK or Safe).
*   **Tokens:**
    *   **$LEFA (ERC-20):** The spending currency. Mintable by Admin, Burnable by User (Redemption).
    *   **$PROV (ERC-1155 or SBT):** The province badge. Metadata contains the URL of the user's upload (Proof of Visit).

---

## 6. User Journey Narrative (Demo Scenario)

**Persona:** Budi (Web2 User, wants vacation discounts).

1.  **Sign Up:** Budi downloads "Lefa", clicks "Sign in with Google."
    *   *System:* Creates wallet `0x123...` in background.
2.  **KYC (Light):** App asks "Enter NIK to unlock redeeming features." Budi enters it.
3.  **Arrival (Macro Loop):** Budi lands in **Lombok**.
    *   He sees a banner: "Claim Lombok Badge."
    *   He takes a selfie at the airport statue.
    *   He goes to the Tourism Info Desk (Partner).
    *   The Staff checks the photo, opens their Admin App, taps "Generate QR."
    *   Budi scans it. **BING!** "Lombok Badge Acquired. 1/38 Collected."
4.  **Activity (Micro Loop):** Budi goes to Sade Village.
    *   Quest: "Learn Weaving." Reward: 500 LEFA.
    *   Budi weaves cloth, takes photo.
    *   The Village Head (Local Ranger) generates a QR on his phone.
    *   Budi scans. **BING!** "+500 LEFA Tokens."
5.  **Redemption:**
    *   Budi has 500 LEFA.
    *   He sees a woven scarf costing 500 LEFA.
    *   He clicks "Pay with LEFA" in app -> Shows QR to Village Head -> Transaction Done.

---

## 7. Skeptical Analyst Notes (Risks & Mitigations)

| Potential Risk | Mitigation Strategy |
| :--- | :--- |
| **Fake Photos (Google Images)** | **Phygital Verification:** The requirement to scan a QR generated by a human (Ranger) ensures the user is physically present with the verifier. |
| **Ranger Collusion (Verifier giving free points)** | **Rate Limiting:** A single Ranger account can only generate X amount of QRs per hour. **Geo-Lock:** Ranger App only works within specific GPS coordinates. |
| **Connectivity in Remote Areas** | **Offline Signing:** The Admin app generates a cryptographically signed QR offline. The User app scans it and stores the "Claim Request" until the user reaches a Wi-Fi spot to submit the transaction to blockchain. |
| **Gas Costs for MVP** | Use a Testnet (Sepolia/Base Sepolia) for the Demo to ensure $0 cost. For production, allocate a "Marketing Budget" to act as the Paymaster for gas fees. |

---