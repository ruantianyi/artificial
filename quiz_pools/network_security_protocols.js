window.QUIZ_EXTRA = window.QUIZ_EXTRA || [];
window.OPEN_POOL = window.OPEN_POOL || [];
// network_security_protocols extra pool: 300 QUIZ_EXTRA (6 sections x 50, all mc, answers balanced) + 20 OPEN_POOL.
window.QUIZ_EXTRA.push(
  // Section 1: Foundations: Properties, Threats and Layers (50)
  { section: 1, d: 1, t: 'mc', q: "The CIA triad refers to...", o: ["Confidentiality, Integrity and Availability","Confidentiality, Integrity and Authentication","Centralization, Isolation and Access","Computing, Internet and Architecture"], a: 0 },
  { section: 1, d: 1, t: 'mc', q: "A passive network attack...", o: ["Injects forged packets to steal sessions","Reads or copies traffic without changing it","Floods a server until it stops responding","Replays an old valid message verbatim"], a: 1 },
  { section: 1, d: 1, t: 'mc', q: "An active network attack...", o: ["Only observes traffic from a tap","Only maps open ports for later use","Modifies, drops, injects or replays traffic","Stores encrypted traffic for offline study"], a: 2 },
  { section: 1, d: 1, t: 'mc', q: "A man-in-the-middle attack requires the attacker to...", o: ["Own the destination server","Know the victim password in advance","Control every router on the Internet","Sit on the communication path and impersonate an endpoint"], a: 3 },
  { section: 1, d: 1, t: 'mc', q: "Spoofing is...", o: ["Presenting a fake identity, such as a forged IP or MAC address","A denial-of-service flood","Reading encrypted traffic","Deleting log files"], a: 0 },
  { section: 1, d: 1, t: 'mc', q: "Which well-known port is used by SSH remote login?", o: ["443/tcp","22/tcp","53/udp","25/tcp"], a: 1 },
  { section: 1, d: 1, t: 'mc', q: "Relative to TCP, TLS...", o: ["Replaces the IP layer entirely","Encrypts Ethernet frames at layer 2","Runs over TCP and protects the application data stream","Sends data without any transport"], a: 2 },
  { section: 1, d: 1, t: 'mc', q: "Loss of availability is most directly caused by...", o: ["Passive eavesdropping","Undetected message modification","A forged digital signature","A denial-of-service flood"], a: 3 },
  { section: 1, d: 1, t: 'mc', q: "An integrity failure on the wire means...", o: ["Data was altered without detection","Data was encrypted for storage","Data arrived too slowly","Data was backed up twice"], a: 0 },
  { section: 1, d: 1, t: 'mc', q: "Plaintext is...", o: ["The encrypted output sent on the wire","The original readable data before encryption","The secret key shared by both parties","A hash of the ciphertext"], a: 1 },
  { section: 1, d: 2, t: 'mc', q: "Non-repudiation means...", o: ["The message can be read by anyone","The receiver cannot discard the message","The sender cannot credibly deny sending a signed message","Timestamps are never needed"], a: 2 },
  { section: 1, d: 2, t: 'mc', q: "Authentication differs from authorization because authentication...", o: ["Decides which actions a verified entity may take","Encrypts the session keys","Assigns IP addresses","Verifies who or what an entity is"], a: 3 },
  { section: 1, d: 2, t: 'mc', q: "A replay attack...", o: ["Resends a previously captured valid message as if it were fresh","Reads a message and forwards it unchanged in real time","Guesses a password online repeatedly","Floods a link with junk packets"], a: 0 },
  { section: 1, d: 2, t: 'mc', q: "Defense in depth means...", o: ["Using the longest possible password everywhere","Layering several independent controls so one failure is not fatal","Encrypting only the outermost network edge","Disabling all logging to save space"], a: 1 },
  { section: 1, d: 2, t: 'mc', q: "The principle of least privilege says an account or service should...", o: ["Be a domain administrator for convenience","Share one password across the team","Hold only the rights its task requires","Never expire credentials"], a: 2 },
  { section: 1, d: 2, t: 'mc', q: "Security through obscurity is fragile because...", o: ["Secret algorithms are always slow","Public algorithms cannot be encrypted","Keys are then never needed","One leak or reverse-engineering exposes every user at once"], a: 3 },
  { section: 1, d: 2, t: 'mc', q: "In the OSI model, IP operates at...", o: ["Layer 3, the network layer","Layer 2, the data-link layer","Layer 4, the transport layer","Layer 7, the application layer"], a: 0 },
  { section: 1, d: 2, t: 'mc', q: "On an old shared hub or open Wi-Fi, a passive sniffer can...", o: ["Alter packets invisibly","See other users' plaintext traffic","Assign itself a victim IP address","Forge router certificates"], a: 1 },
  { section: 1, d: 2, t: 'mc', q: "Under the simple model risk = likelihood x impact, doubling impact while holding likelihood fixed...", o: ["Halves the risk score","Leaves the risk score unchanged","Doubles the risk score","Squares the risk score"], a: 2 },
  { section: 1, d: 2, t: 'mc', q: "Segmenting a network into zones mainly limits...", o: ["How fast packets cross the core","The size of routing tables","The number of DNS queries","How far an attacker can move after one breach"], a: 3 },
  { section: 1, d: 3, t: 'mc', q: "ARP spoofing attacks a LAN by...", o: ["Poisoning ARP caches so victim traffic flows to the attacker MAC","Flooding switch ports until fail-open mode","Forging DNSSEC signatures","Exhausting DHCP address pools only"], a: 0 },
  { section: 1, d: 3, t: 'mc', q: "VLAN hopping typically abuses...", o: ["IPsec transport mode","802.1Q trunk double-tagging or an exposed trunk port","TLS session resumption","DNS cache TTL values"], a: 1 },
  { section: 1, d: 3, t: 'mc', q: "The TCP header is at least 20 bytes and at most...", o: ["40 bytes always","128 bytes with options","60 bytes with options","20 bytes always"], a: 2 },
  { section: 1, d: 3, t: 'mc', q: "The fixed IPv6 base header is...", o: ["20 bytes","60 bytes","8 bytes","40 bytes"], a: 3 },
  { section: 1, d: 3, t: 'mc', q: "With a 1500-byte IP MTU (20-byte IP header), a 4000-byte IP payload needs how many fragments?", o: ["3","2","4","8"], a: 0 },
  { section: 1, d: 3, t: 'mc', q: "Ports 0 to 1023 are the...", o: ["Ephemeral client ports","Well-known system ports","Private registered range","Multicast range"], a: 1 },
  { section: 1, d: 3, t: 'mc', q: "The IANA ephemeral port range for client source ports is...", o: ["1024 to 49151","1 to 65535","49152 to 65535","32768 to 61000"], a: 2 },
  { section: 1, d: 3, t: 'mc', q: "A distributed denial-of-service attack differs from a plain DoS by...", o: ["Encrypting the flood traffic","Targeting only DNS resolvers","Requiring a stolen server certificate","Using many sources to flood the target"], a: 3 },
  { section: 1, d: 3, t: 'mc', q: "To impersonate an endpoint in a man-in-the-middle attack, the attacker must also...", o: ["Present credentials or keys the victim accepts as genuine","Merely observe one packet","Know the victim MAC address","Set a low TTL value"], a: 0 },
  { section: 1, d: 3, t: 'mc', q: "Which mechanism primarily guarantees integrity in transit?", o: ["A longer password","A message authentication code or digital signature","Port knocking","A hidden SSID"], a: 1 },
  { section: 1, d: 4, t: 'mc', q: "A 2^32 keyspace is searched at 2^22 guesses per second. Worst-case exhaustive time is...", o: ["512 seconds","2048 seconds","1024 seconds","4096 seconds"], a: 2 },
  { section: 1, d: 4, t: 'mc', q: "A uniformly random 10-character lowercase password has about how much entropy?", o: ["40 bits","52 bits","26 bits","47 bits"], a: 3 },
  { section: 1, d: 4, t: 'mc', q: "An 8-digit numeric PIN chosen uniformly has about how much entropy?", o: ["About 27 bits","About 13 bits","About 33 bits","About 40 bits"], a: 0 },
  { section: 1, d: 4, t: 'mc', q: "A sniffer on an unencrypted link copies a 5 MB plaintext download. How many bytes of content were exposed?", o: ["500 bytes","5000000 bytes","5242880 bytes","50 bytes"], a: 1 },
  { section: 1, d: 4, t: 'mc', q: "At 99.9 percent availability, expected downtime per year is about...", o: ["52 minutes","8.8 minutes","8.8 hours","3.6 days"], a: 2 },
  { section: 1, d: 4, t: 'mc', q: "A service promises four nines of uptime (99.99 percent availability). Its expected yearly downtime is about...", o: ["5.26 hours","8.8 hours","4.4 minutes","52.6 minutes"], a: 3 },
  { section: 1, d: 4, t: 'mc', q: "With a 1500-byte IP MTU and 20-byte IP plus 20-byte TCP headers, the largest TCP payload per packet is...", o: ["1460 bytes","1440 bytes","1480 bytes","1500 bytes"], a: 0 },
  { section: 1, d: 4, t: 'mc', q: "Session hijacking becomes practical mainly when session tokens are...", o: ["Bound to a TLS channel","Predictable or sent in plaintext","Short-lived and random","Rotated after each use"], a: 1 },
  { section: 1, d: 4, t: 'mc', q: "A protocol downgrade attack...", o: ["Reads traffic without modifying it","Exhausts a server connection table","Forces peers onto a weaker older protocol version","Forges DNS answers"], a: 2 },
  { section: 1, d: 4, t: 'mc', q: "SSL stripping (protocol stripping) attacks by...", o: ["Encrypting victim traffic with attacker keys","Downgrading Wi-Fi to WEP only","Replaying a TLS Finished message","Removing TLS from an HTTP session to keep the victim in plaintext"], a: 3 },
  { section: 1, d: 5, t: 'mc', q: "A hospital sends unencrypted telemetry over open Wi-Fi. The primary failure is...", o: ["Confidentiality loss to passive eavesdropping","Integrity loss from a forged signature","Availability loss from a cable cut","Non-repudiation failure in court"], a: 0 },
  { section: 1, d: 5, t: 'mc', q: "Can integrity hold without confidentiality?", o: ["No: integrity always requires encryption","Yes: a digital signature over plaintext gives integrity and authenticity with no secrecy","Yes, but only with AH tunnel mode","No: signatures require secret messages"], a: 1 },
  { section: 1, d: 5, t: 'mc', q: "Encryption without integrity is risky because...", o: ["Encryption is always slow","Keys become public automatically","Malleable ciphertexts can be altered in meaningful ways undetected","Replay windows shrink to zero"], a: 2 },
  { section: 1, d: 5, t: 'mc', q: "Link-layer encryption alone fails to protect end-to-end traffic because...", o: ["Links are too fast for crypto","MAC addresses become secret","Frames reveal the payload anyway","Every intermediate router decrypts and re-encrypts the packet"], a: 3 },
  { section: 1, d: 5, t: 'mc', q: "A sound threat model starts by fixing...", o: ["The asset, the adversary capabilities and the attack surface","The vendor of the firewall","The cable length between hosts","The office seating plan"], a: 0 },
  { section: 1, d: 5, t: 'mc', q: "In STRIDE, the letter R stands for...", o: ["Routing","Repudiation","Redundancy","Rekeying"], a: 1 },
  { section: 1, d: 5, t: 'mc', q: "In STRIDE, Tampering threatens...", o: ["Availability of a flooded server","Password secrecy only","Integrity of data in storage or transit","DNS names only"], a: 2 },
  { section: 1, d: 5, t: 'mc', q: "Which control is primarily detective rather than preventive?", o: ["A firewall default-deny rule","TLS encryption","An encrypted backup","An intrusion detection system and audit logs"], a: 3 },
  { section: 1, d: 5, t: 'mc', q: "Air gaps fail most often through...", o: ["Removable media and supply-chain/insider paths","Excess cable length","Slow disks","Large routing tables"], a: 0 },
  { section: 1, d: 5, t: 'mc', q: "A single flat LAN with one breach reaching the domain controllers is mitigated best by...", o: ["Hiding the SSID","Network segmentation with least-privilege paths between zones","Longer hostnames","Disabling logging on servers"], a: 1 },
  // Section 2: TLS Handshakes, Records and Forward Secrecy (50)
  { section: 2, d: 1, t: 'mc', q: "After the TLS handshake, application bytes are protected by...", o: ["The server RSA or ECDHE long-term key directly","The certificate private key on every record","Symmetric session keys in TLS records","Plaintext until the first alert"], a: 2 },
  { section: 2, d: 1, t: 'mc', q: "The TLS handshake primarily negotiates...", o: ["IP addresses for both peers","DNS names for both peers","Ethernet frame sizes","Protocol version, cipher suite and fresh session keys"], a: 3 },
  { section: 2, d: 1, t: 'mc', q: "A server certificate proves identity because...", o: ["A trusted CA signed it and the client verifies the chain and hostname","The server chose a secret port","The server IP matches a DNS record","The handshake uses a long key"], a: 0 },
  { section: 2, d: 1, t: 'mc', q: "The first TLS handshake flight from the client is...", o: ["ServerHello with the certificate","ClientHello with version, random and cipher suites","ChangeCipherSpec alone","An application data record"], a: 1 },
  { section: 2, d: 1, t: 'mc', q: "TLS ChangeCipherSpec signals...", o: ["That the certificate expired","That renegotiation is required","The end of plaintext handshake and the start of protected records","A fatal alert to close the connection"], a: 2 },
  { section: 2, d: 1, t: 'mc', q: "TLS Finished messages...", o: ["Carry client application data","Replace the server certificate","Negotiate new IP addresses","Verify the whole handshake transcript under the new keys"], a: 3 },
  { section: 2, d: 1, t: 'mc', q: "Bulk data encryption in TLS uses...", o: ["Fast symmetric ciphers with fresh session keys","RSA-2048 signing every record","The CA root key","Static DH with a fixed group"], a: 0 },
  { section: 2, d: 1, t: 'mc', q: "Asymmetric cryptography in the handshake is used mainly for...", o: ["Encrypting megabytes of payload","Authentication and key agreement","Compressing records","Assigning session IDs"], a: 1 },
  { section: 2, d: 1, t: 'mc', q: "SNI in the ClientHello tells the server...", o: ["The client password hash","The session key premaster","Which hostname the client wants, so the right certificate can be chosen","The client IP geolocation"], a: 2 },
  { section: 2, d: 1, t: 'mc', q: "ALPN in the handshake...", o: ["Allocates IP addresses","Selects the Wi-Fi channel","Signs the certificate","Negotiates the application protocol such as h2 or http/1.1"], a: 3 },
  { section: 2, d: 2, t: 'mc', q: "TLS 1.3 (RFC 8446) was published in...", o: ["2018","2008","1999","2024"], a: 0 },
  { section: 2, d: 2, t: 'mc', q: "TLS 1.2 (RFC 5246) was published in...", o: ["2018","2008","1996","2015"], a: 1 },
  { section: 2, d: 2, t: 'mc', q: "Forward secrecy means...", o: ["Keys never expire","All traffic is public","Compromise of a long-term key later does not decrypt recorded sessions","Certificates are unnecessary"], a: 2 },
  { section: 2, d: 2, t: 'mc', q: "Static RSA key transport in TLS 1.2 lacks forward secrecy because...", o: ["RSA keys are too short","ECDHE is used instead","Records are uncompressed","The premaster is encrypted to the long-term server RSA key"], a: 3 },
  { section: 2, d: 2, t: 'mc', q: "Session resumption saves handshake round trips by...", o: ["Reusing a previously established session secret safely","Skipping certificate validation forever","Disabling encryption for the new session","Sharing one key across all clients"], a: 0 },
  { section: 2, d: 2, t: 'mc', q: "TLS 1.3 zero-RTT early data is sent...", o: ["Only after two full handshakes","With the first ClientHello on a resumed session","Inside the server certificate","As plaintext HTTP on port 80"], a: 1 },
  { section: 2, d: 2, t: 'mc', q: "Which cipher families provide AEAD record protection commonly used in TLS 1.3?", o: ["DES and RC4","AES-CBC with separate MAC only","AES-GCM and ChaCha20-Poly1305","RSA-OAEP per record"], a: 2 },
  { section: 2, d: 2, t: 'mc', q: "Legacy CBC-with-MAC TLS 1.2 records were risky because...", o: ["CBC is a stream cipher","MAC keys were always public","Records carried certificates","Padding and MAC errors could leak information (padding-oracle family)"], a: 3 },
  { section: 2, d: 2, t: 'mc', q: "The client validates a leaf certificate by...", o: ["Building a chain leaf to intermediate to trusted root and checking hostname and dates","Trusting any self-signed certificate","Checking only the leaf signature","Skipping expiry checks"], a: 0 },
  { section: 2, d: 2, t: 'mc', q: "Modern hostname verification checks the name against...", o: ["The old CN field only, ignoring SAN","The Subject Alternative Name entries","The server IP address only","The issuing CA name only"], a: 1 },
  { section: 2, d: 3, t: 'mc', q: "In TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256, ECDHE_RSA means...", o: ["Static RSA key transport","Elliptic-curve encryption of all records","Ephemeral ECDHE key exchange authenticated with an RSA signature","ECDSA certificates required"], a: 2 },
  { section: 2, d: 3, t: 'mc', q: "ServerKeyExchange in TLS 1.2 ECDHE carries...", o: ["The server long-term private key","A second certificate chain","Client application data","Signed ephemeral DH parameters for this session"], a: 3 },
  { section: 2, d: 3, t: 'mc', q: "TLS 1.3 removed static RSA and static DH key transport so that...", o: ["Every session uses ephemeral key agreement with forward secrecy","Certificates became optional","Record encryption became asymmetric","Handshake messages became plaintext"], a: 0 },
  { section: 2, d: 3, t: 'mc', q: "Downgrade protection in TLS 1.3 uses...", o: ["Longer certificates","Finished transcript verification and a downgrade sentinel in ServerHello randomness","A second TCP connection","Plaintext version negotiation only"], a: 1 },
  { section: 2, d: 3, t: 'mc', q: "The 2009 TLS renegotiation flaw allowed...", o: ["Reading the server private key","Forging DNS answers","An attacker to inject prefix data into a client-authenticated stream","Bypassing Wi-Fi passwords"], a: 2 },
  { section: 2, d: 3, t: 'mc', q: "POODLE attacked...", o: ["TLS 1.3 AEAD records","DNSSEC validation","IKEv2 DH groups","SSL 3.0 CBC padding with forced protocol fallback"], a: 3 },
  { section: 2, d: 3, t: 'mc', q: "Heartbleed leaked memory because the TLS heartbeat extension...", o: ["Failed to bounds-check a length field (up to 64 K per request)","Encrypted records twice","Skipped certificate checks","Used DES by default"], a: 0 },
  { section: 2, d: 3, t: 'mc', q: "An RSA-2048 modulus is how many bytes long?", o: ["128 bytes","256 bytes","512 bytes","2048 bytes"], a: 1 },
  { section: 2, d: 3, t: 'mc', q: "An uncompressed P-256 ephemeral public point is...", o: ["32 bytes","33 bytes compressed only","65 bytes (prefix plus two 32-byte coordinates)","256 bytes"], a: 2 },
  { section: 2, d: 3, t: 'mc', q: "Over-resumption in TLS 1.2 abbreviated handshake still requires...", o: ["No messages at all","Certificate re-issuance","An RSA key transport flight","One round trip to re-derive fresh keys"], a: 3 },
  { section: 2, d: 4, t: 'mc', q: "At 100 ms RTT, TLS 1.2 full-handshake flights after TCP add how much time to first encrypted data?", o: ["200 ms","100 ms","300 ms","400 ms"], a: 0 },
  { section: 2, d: 4, t: 'mc', q: "After TCP opens on a 100 ms path, TLS 1.3 needs a single handshake round trip. Added time to first encrypted data is...", o: ["200 ms","100 ms","300 ms","50 ms"], a: 1 },
  { section: 2, d: 4, t: 'mc', q: "At 100 ms RTT from the opening SYN, TLS 1.2 reaches first encrypted application data after about...", o: ["200 ms total","400 ms total","300 ms total","100 ms total"], a: 2 },
  { section: 2, d: 4, t: 'mc', q: "At 100 ms RTT, TLS 1.3 with TCP reaches first encrypted application data after about...", o: ["300 ms total","100 ms total","400 ms total","200 ms total"], a: 3 },
  { section: 2, d: 4, t: 'mc', q: "At 100 ms RTT and an abbreviated TLS 1.2 resumption (1 RTT), the saving versus a full TLS 1.2 handshake after TCP is...", o: ["100 ms saved","200 ms saved","50 ms saved","No saving"], a: 0 },
  { section: 2, d: 4, t: 'mc', q: "Moving from TLS 1.2 (2 RTT) to TLS 1.3 (1 RTT) after TCP cuts handshake latency by...", o: ["25 percent","50 percent","75 percent","10 percent"], a: 1 },
  { section: 2, d: 4, t: 'mc', q: "The random value in each TLS handshake hello is how many bytes?", o: ["16 bytes","64 bytes","32 bytes","128 bytes"], a: 2 },
  { section: 2, d: 4, t: 'mc', q: "The RSA premaster secret in TLS 1.2 is how many bytes (2-byte version plus 46 random)?", o: ["32 bytes","256 bytes","16 bytes","48 bytes"], a: 3 },
  { section: 2, d: 4, t: 'mc', q: "The TLS 1.2 Finished verify_data field is how many bytes?", o: ["12 bytes","32 bytes","16 bytes","48 bytes"], a: 0 },
  { section: 2, d: 4, t: 'mc', q: "At 200 ms RTT, TLS 1.3 zero-RTT resumption puts early data on the wire after...", o: ["Two extra round trips","The TCP-open time plus one ClientHello flight (about 200 ms from SYN)","Four round trips","A certificate re-check round trip"], a: 1 },
  { section: 2, d: 5, t: 'mc', q: "An attacker records TLS 1.2 RSA-transport traffic and steals the server key a year later. Result...", o: ["Only future sessions are affected","Nothing: ECDHE was used","All recorded sessions for that key can be decrypted","Only DNS lookups are exposed"], a: 2 },
  { section: 2, d: 5, t: 'mc', q: "An attacker records TLS 1.3 traffic and steals the server signing key later. Recorded application data stays safe because...", o: ["RSA-2048 is unbreakable","Certificates hide the traffic","TCP sequence numbers protect it","Session keys came from ephemeral ECDHE and were erased"], a: 3 },
  { section: 2, d: 5, t: 'mc', q: "Mutual TLS (mTLS) adds to the handshake...", o: ["Client Certificate and CertificateVerify messages authenticated by the client key","Weaker server authentication","A plaintext password field","Answers over DNS"], a: 0 },
  { section: 2, d: 5, t: 'mc', q: "In TLS 1.3, which handshake messages become encrypted under handshake keys?", o: ["ClientHello and ServerHello","Everything after ServerHello, including certificates","Only application data","Only alerts"], a: 1 },
  { section: 2, d: 5, t: 'mc', q: "The TLS 1.3 downgrade sentinel is...", o: ["A second certificate","An extra DNS query","A fixed pattern in the last 8 bytes of ServerHello randomness when a 1.3 server negotiates 1.2","A longer TCP header"], a: 2 },
  { section: 2, d: 5, t: 'mc', q: "An ALPN mismatch with no common protocol triggers...", o: ["Silent plaintext fallback","Automatic downgrade to TLS 1.0","Certificate re-issuance","A no_application_protocol fatal alert"], a: 3 },
  { section: 2, d: 5, t: 'mc', q: "Certificate pinning trades security for...", o: ["Operational risk when keys rotate before pins update","Faster handshakes always","Weaker server authentication","Longer certificate lifetimes"], a: 0 },
  { section: 2, d: 5, t: 'mc', q: "OCSP stapling helps because...", o: ["Clients skip chain validation","The server presents a fresh signed revocation status with its handshake","Certificates never expire","A root CA signs each record"], a: 1 },
  { section: 2, d: 5, t: 'mc', q: "Which family was removed from TLS 1.3 suites?", o: ["AES-GCM","ECDHE","Static RSA/DH transport, CBC modes, RC4 and 3DES","ChaCha20-Poly1305"], a: 2 },
  { section: 2, d: 5, t: 'mc', q: "An attacker who replays a captured TLS 1.3 zero-RTT request can...", o: ["Decrypt the session keys","Forge the server certificate","Downgrade the cipher suite silently","Cause the server-side action to execute again unless anti-replay checks apply"], a: 3 },
  // Section 3: IPsec and VPN Tunnels (50)
  { section: 3, d: 1, t: 'mc', q: "ESP provides...", o: ["Confidentiality and optionally integrity for IP payloads","Integrity only, with no encryption","Key exchange by itself","DNS authentication"], a: 0 },
  { section: 3, d: 1, t: 'mc', q: "AH provides...", o: ["Encryption of the payload","Integrity and origin authentication without encryption","Automatic NAT traversal","Certificate issuance"], a: 1 },
  { section: 3, d: 1, t: 'mc', q: "IKE is the protocol that...", o: ["Carries encrypted user packets directly","Resolves DNS names securely","Negotiates security associations and keying material","Issues TLS certificates"], a: 2 },
  { section: 3, d: 1, t: 'mc', q: "In tunnel mode, IPsec...", o: ["Encrypts only TCP headers","Leaves the original header outermost","Skips IKE negotiation","Wraps the whole original packet in a new outer IP header between gateways"], a: 3 },
  { section: 3, d: 1, t: 'mc', q: "In transport mode, IPsec...", o: ["Protects the payload while keeping the original IP header outermost","Hides both endpoint addresses from the path","Requires two gateways always","Encrypts Ethernet frames"], a: 0 },
  { section: 3, d: 1, t: 'mc', q: "The SPI field in ESP...", o: ["Stores the session password","Identifies which security association protects the packet","Carries the client IP geolocation","Replaces the sequence number"], a: 1 },
  { section: 3, d: 1, t: 'mc', q: "IKE control messages use UDP port...", o: ["4500","443","500","853"], a: 2 },
  { section: 3, d: 1, t: 'mc', q: "When IPsec passes through NAT, NAT-T encapsulates it in UDP port...", o: ["500","53","88","4500"], a: 3 },
  { section: 3, d: 1, t: 'mc', q: "A VPN over a public network achieves privacy mainly by...", o: ["Encrypting and authenticating traffic through a tunnel","Using a secret SSID","Renaming packets","Disabling routing updates"], a: 0 },
  { section: 3, d: 1, t: 'mc', q: "GRE by itself...", o: ["Encrypts payloads with AES-GCM","Tunnels packets without encryption or authentication","Negotiates Diffie-Hellman keys","Validates certificates"], a: 1 },
  { section: 3, d: 2, t: 'mc', q: "AH integrity covers...", o: ["Every header field including TTL","Only the ESP next-header field","Immutable IP header fields plus the payload","Nothing outside the payload"], a: 2 },
  { section: 3, d: 2, t: 'mc', q: "The ESP trailer carries...", o: ["The outer source address only","A second IP header","A DNS TTL value","Padding and the next-header value after the encrypted payload"], a: 3 },
  { section: 3, d: 2, t: 'mc', q: "IKE_SA_INIT in IKEv2...", o: ["Exchanges DH values and nonces to establish the IKE SA","Carries bulk user data","Is a TLS-style certificate flight","Replaces all CHILD_SAs"], a: 0 },
  { section: 3, d: 2, t: 'mc', q: "IKE_AUTH in IKEv2...", o: ["Sends user email","Authenticates the IKE peers and installs the first CHILD_SA traffic keys","Assigns Wi-Fi channels","Issues DNSSEC keys"], a: 1 },
  { section: 3, d: 2, t: 'mc', q: "Security associations are rekeyed before expiry mainly to...", o: ["Avoid DH entirely","Remove the need for SPIs","Limit data protected under any single key","Hide packet sizes"], a: 2 },
  { section: 3, d: 2, t: 'mc', q: "IPsec anti-replay protection counts on...", o: ["TCP timestamps","DNS TTL values","TLS session tickets","Monotonic sequence numbers and a sliding receive window"], a: 3 },
  { section: 3, d: 2, t: 'mc', q: "NAT keepalives in NAT-T mainly...", o: ["Keep NAT mappings open during idle periods","Refresh DNS caches","Rotate certificates","Rekey the IKE SA fully"], a: 0 },
  { section: 3, d: 2, t: 'mc', q: "L2TP by itself...", o: ["Encrypts with AES-GCM natively","Needs IPsec underneath for confidentiality and peer authentication","Replaces IKE","Signs mail headers"], a: 1 },
  { section: 3, d: 2, t: 'mc', q: "Full-tunnel VPN routes...", o: ["Only internal subnets on request","Nothing until a browser opens","All of a client traffic into the tunnel","DNS queries only, in plaintext"], a: 2 },
  { section: 3, d: 2, t: 'mc', q: "Split-tunnel VPN routes...", o: ["All traffic into the tunnel always","Traffic only between two servers","No traffic, by design","Only selected internal traffic into the tunnel"], a: 3 },
  { section: 3, d: 3, t: 'mc', q: "Using the lesson 62-byte ESP tunnel model, a 1200-byte inner packet becomes...", o: ["1262 bytes","1200 bytes","1232 bytes","1240 bytes"], a: 0 },
  { section: 3, d: 3, t: 'mc', q: "Using the lesson 62-byte ESP tunnel model, a 1450-byte inner packet on a 1500-byte MTU link...", o: ["1450 bytes unchanged","1512 bytes, so it fragments","1500 bytes exactly","1440 bytes after padding removal"], a: 1 },
  { section: 3, d: 3, t: 'mc', q: "Tunnel mode hides the inner source and destination addresses from...", o: ["The receiving gateway itself","The IKE peers","Observers on the transit path between gateways","Users inside the tunnel"], a: 2 },
  { section: 3, d: 3, t: 'mc', q: "Transport mode leaves visible on the wire...", o: ["Inner application payloads in plaintext","Session keys","Wi-Fi passphrases","The original endpoint IP addresses"], a: 3 },
  { section: 3, d: 3, t: 'mc', q: "ESP with AES-GCM authenticates the ciphertext through...", o: ["The AEAD integrity tag (ICV)","A separate AH header","TCP checksums","DNSSEC signatures"], a: 0 },
  { section: 3, d: 3, t: 'mc', q: "AH commonly breaks behind NAT because...", o: ["AH uses UDP port 4500","Address rewriting invalidates the integrity check over those fields","NAT forbids tunnels","AH encrypts the header twice"], a: 1 },
  { section: 3, d: 3, t: 'mc', q: "MOBIKE in IKEv2 lets a peer...", o: ["Skip DH entirely","Send plaintext fallbacks","Survive IP address changes without full renegotiation","Mint certificates locally"], a: 2 },
  { section: 3, d: 3, t: 'mc', q: "Dead-peer detection in IKEv2...", o: ["Rotates Wi-Fi channels","Refreshes DNSSEC keys","Reissues TLS tickets","Probes silent peers with liveness checks before declaring failure"], a: 3 },
  { section: 3, d: 3, t: 'mc', q: "A CHILD_SA in IKEv2...", o: ["Protects user traffic selected by traffic selectors under the IKE SA","Authenticates certificates","Carries IKE control only","Replaces the IKE SA"], a: 0 },
  { section: 3, d: 3, t: 'mc', q: "ESP null encryption (ESP-NULL) still provides...", o: ["Confidentiality without headers","Integrity and authentication without confidentiality","A public key exchange","Address hiding of transport headers"], a: 1 },
  { section: 3, d: 4, t: 'mc', q: "ESP tunnel overhead of 62 bytes on 1400-byte inner packets is about...", o: ["0.44 percent","44 percent","4.4 percent","1.4 percent"], a: 2 },
  { section: 3, d: 4, t: 'mc', q: "An SA lifetime of 3600 seconds over 24 hours creates how many successive SAs?", o: ["12","48","10","24"], a: 3 },
  { section: 3, d: 4, t: 'mc', q: "At 100000 packets per second, a 32-bit ESP sequence number wraps after about...", o: ["11.9 hours","71 minutes","4.9 days","42 seconds"], a: 0 },
  { section: 3, d: 4, t: 'mc', q: "A WireGuard handshake at 80 ms RTT completes its first encrypted data after about...", o: ["160 ms (two round trips)","80 ms (one round trip)","240 ms (three round trips)","40 ms"], a: 1 },
  { section: 3, d: 4, t: 'mc', q: "With 1438 inner bytes carried per 1500-byte outer packet, a 3000-byte inner datagram needs...", o: ["2 fragments","4 fragments","3 fragments","1 fragment if compressed"], a: 2 },
  { section: 3, d: 4, t: 'mc', q: "Goodput efficiency when 1438 of 1500 wire bytes are inner payload is about...", o: ["91.2 percent","99.1 percent","88.4 percent","95.9 percent"], a: 3 },
  { section: 3, d: 4, t: 'mc', q: "The SPI space in ESP and AH is how many bits?", o: ["32 bits","64 bits","16 bits","128 bits"], a: 0 },
  { section: 3, d: 4, t: 'mc', q: "An inner packet of 1000 bytes with 62 bytes overhead needs 8 copies sent. Total wire bytes...", o: ["8000 bytes","8496 bytes","8062 bytes","8500 bytes"], a: 1 },
  { section: 3, d: 4, t: 'mc', q: "Rekeying one SA every 3600 seconds for a 30-day month yields how many SAs?", o: ["360","1440","720","24"], a: 2 },
  { section: 3, d: 4, t: 'mc', q: "At 1000 packets per second, 32-bit sequence wrap takes about...", o: ["11.9 hours","71 minutes","497 days","49.7 days"], a: 3 },
  { section: 3, d: 5, t: 'mc', q: "Modern deployments usually prefer ESP-only over AH-plus-ESP because...", o: ["ESP already gives integrity and confidentiality, and AH adds NAT fragility","AH encrypts better than ESP","ESP cannot authenticate ciphertext","IKE requires AH headers"], a: 0 },
  { section: 3, d: 5, t: 'mc', q: "The main residual leak of an IPsec tunnel against a path observer is...", o: ["Inner payload plaintext","Packet sizes, timing and outer endpoints (traffic analysis)","Session keys","Inner IP addresses"], a: 1 },
  { section: 3, d: 5, t: 'mc', q: "WireGuard is distinctive because it...", o: ["Supports every legacy cipher for compatibility","Uses certificates for every handshake","Fixes one modern suite (Curve25519, ChaCha20-Poly1305) with a minimal handshake","Runs over TCP port 443 only"], a: 2 },
  { section: 3, d: 5, t: 'mc', q: "TLS VPNs differ from IPsec VPNs mainly by operating at...", o: ["Ethernet layer 2 only","Physical layer signalling","DNS resolver layer","Transport/application layer over a TLS session instead of layer 3"], a: 3 },
  { section: 3, d: 5, t: 'mc', q: "Perfect forward secrecy for CHILD_SAs in IKEv2 is obtained by...", o: ["Running a fresh DH exchange for child keying material","Longer SA lifetimes","Static pre-shared keys","Disabling anti-replay windows"], a: 0 },
  { section: 3, d: 5, t: 'mc', q: "A split tunnel can endanger the corporate network when it...", o: ["Encrypts local subnets twice","Lets a compromised endpoint reach the LAN while also browsing hostile sites","Skips IKE_AUTH","Uses tunnel mode outbound"], a: 1 },
  { section: 3, d: 5, t: 'mc', q: "Crypto-agility failures in IPsec historically came from...", o: ["SPI values being 32-bit","Too-frequent rekeying","Negotiating weak DH groups and ciphers that peers still accepted","UDP encapsulation of IKE"], a: 2 },
  { section: 3, d: 5, t: 'mc', q: "When outer packets fragment, inner reassembly happens at...", o: ["Every transit router","The DNS resolver","The Wi-Fi access point","The tunnel endpoint receiving the fragments"], a: 3 },
  { section: 3, d: 5, t: 'mc', q: "IPsec and TLS complement each other because IPsec secures...", o: ["IP-layer flows between hosts or gateways, TLS secures application streams end to end","Email headers only","DNS names only","Physical cable taps only"], a: 0 },
  { section: 3, d: 5, t: 'mc', q: "An IKE peer that accepts IKEv1 aggressive mode with a weak group PSK risks...", o: ["Faster handshakes only","Offline PSK guessing once the hash exchange is captured","Certificate-free operation by design","Nothing measurable"], a: 1 },
  // Section 4: DNS Security and Mail Authentication (50)
  { section: 4, d: 1, t: 'mc', q: "An A record maps a hostname to...", o: ["An IPv6 address","Mail servers","An IPv4 address","An alias target"], a: 2 },
  { section: 4, d: 1, t: 'mc', q: "An AAAA record maps a hostname to...", o: ["An IPv4 address","Alias text","Zone authority data","An IPv6 address"], a: 3 },
  { section: 4, d: 1, t: 'mc', q: "An MX record lists...", o: ["Mail exchanger hosts for a domain","Name servers for a zone","Certificate authorities","Wi-Fi channels"], a: 0 },
  { section: 4, d: 1, t: 'mc', q: "SPF, DKIM and DMARC policies are published in...", o: ["SOA records","TXT records","NS records","PTR records"], a: 1 },
  { section: 4, d: 1, t: 'mc', q: "The TTL field in a DNS answer tells caches...", o: ["Which resolver signed the answer","How many hops to the authority","How long the answer may be reused before re-querying","The packet MTU"], a: 2 },
  { section: 4, d: 1, t: 'mc', q: "A recursive resolver...", o: ["Only stores zone files","Signs records with DNSSEC keys","Sends mail to MX hosts","Queries on behalf of clients until it reaches an authoritative answer"], a: 3 },
  { section: 4, d: 1, t: 'mc', q: "An authoritative server...", o: ["Answers from the zone data it hosts","Forwards every query to the root","Assigns client IP addresses","Runs IKE negotiations"], a: 0 },
  { section: 4, d: 1, t: 'mc', q: "A CNAME record...", o: ["Stores a public key","Aliases one name to another target name","Lists mail servers","Maps IPv6 addresses"], a: 1 },
  { section: 4, d: 1, t: 'mc', q: "An NS record delegates...", o: ["Mail handling to a host","Keys to a resolver","A subdomain zone to its name servers","Certificates to a CA"], a: 2 },
  { section: 4, d: 1, t: 'mc', q: "The SOA record states...", o: ["Mail routing policy","SPF mechanisms","TLS cipher suites","Zone authority, serial and refresh timers"], a: 3 },
  { section: 4, d: 2, t: 'mc', q: "The 2008 Kaminsky cache-poisoning attack exploited resolvers that...", o: ["Used predictable source ports and transaction IDs, letting forged answers win the race","Disabled DNSSEC everywhere","Forwarded queries over TCP","Cached TXT records too long"], a: 0 },
  { section: 4, d: 2, t: 'mc', q: "In DNSSEC, the DS record in the parent zone...", o: ["Signs address records directly","Hashes the child zone KSK, linking the chain of trust","Encrypts queries","Stores mail policy"], a: 1 },
  { section: 4, d: 2, t: 'mc', q: "An RRSIG record...", o: ["Holds the public key itself","Delegates the zone","Signs an RRset with the zone private key for resolver validation","Caches the answer longer"], a: 2 },
  { section: 4, d: 2, t: 'mc', q: "NSEC records prove...", o: ["Mail authentication results","TLS certificate validity","Wi-Fi association state","Nonexistence of a name or type in a signed zone"], a: 3 },
  { section: 4, d: 2, t: 'mc', q: "The AD bit in a DNS response means...", o: ["The resolver claims the answer was DNSSEC-validated","The answer came from cache unmodified","The zone is unsigned","Encryption is active on the wire"], a: 0 },
  { section: 4, d: 2, t: 'mc', q: "DNS over TLS (DoT) protects queries on...", o: ["Port 443 with HTTP/2","TCP/UDP port 853 with TLS","Port 53 in plaintext","Port 500 with IKE"], a: 1 },
  { section: 4, d: 2, t: 'mc', q: "DNS over HTTPS (RFC 8484) carries DNS messages over...", o: ["IKE on port 500","Plain UDP port 53","HTTPS on port 443","SMTP port 587"], a: 2 },
  { section: 4, d: 2, t: 'mc', q: "SPF evaluates...", o: ["The visible From header identity","Message body hashes","TLS certificate names","Whether the connecting IP may send for the envelope sender domain"], a: 3 },
  { section: 4, d: 2, t: 'mc', q: "DKIM protects a message by...", o: ["Signing selected headers and a body hash with a domain key","Encrypting the whole message","Publishing MX policy","Aligning IP addresses"], a: 0 },
  { section: 4, d: 2, t: 'mc', q: "DMARC checks...", o: ["Wi-Fi signal strength","Alignment between the From domain and SPF or DKIM authenticated domains","Certificate expiry only","Packet sequence numbers"], a: 1 },
  { section: 4, d: 3, t: 'mc', q: "RFC 7208 limits SPF evaluation to at most how many DNS lookups?", o: ["5","3","10","Unlimited"], a: 2 },
  { section: 4, d: 3, t: 'mc', q: "A DMARC record with p=reject instructs receivers to...", o: ["Quarantine and tag it","Monitor silently only","Delete the DNS record","Reject mail that fails DMARC alignment"], a: 3 },
  { section: 4, d: 3, t: 'mc', q: "The DMARC pct tag...", o: ["Applies the policy to only that percentage of failing mail","Encrypts that percentage of messages","Sets the TTL percentage","Lists CA percentages"], a: 0 },
  { section: 4, d: 3, t: 'mc', q: "DKIM selectors let a domain...", o: ["Sign DNS answers","Publish several concurrent signing keys under names like s1 and s2","Rotate TLS certificates","Skip alignment checks"], a: 1 },
  { section: 4, d: 3, t: 'mc', q: "Relaxed DMARC alignment matches domains at the...", o: ["Exact hostname level only","IP address level","Organizational-domain level (subdomains may align)","Certificate level"], a: 2 },
  { section: 4, d: 3, t: 'mc', q: "To win a classic cache-poison race, a forged answer must match...", o: ["Only the qname","Only the TTL value","Only a valid RRSIG","Transaction ID, source port and the exact question asked"], a: 3 },
  { section: 4, d: 3, t: 'mc', q: "Zone cuts need glue address records when...", o: ["In-bailiwick name servers would otherwise be unresolvable","Mail uses SPF","TLS uses SNI","Wi-Fi uses channels"], a: 0 },
  { section: 4, d: 3, t: 'mc', q: "A resolver serving a TTL of 300 seconds may reuse an answer for at most...", o: ["300 seconds per client forever","5 minutes before re-querying","300 minutes","One hour with bug fixes"], a: 1 },
  { section: 4, d: 3, t: 'mc', q: "SPF include chains count toward the lookup limit because...", o: ["Includes encrypt mail","Includes sign headers","Each nested include costs DNS lookups against the same budget","Includes bypass DMARC"], a: 2 },
  { section: 4, d: 3, t: 'mc', q: "DMARC tags sp= and adkim= control...", o: ["Wi-Fi channels and keys","SA lifetimes","Certificate pinning","Subdomain policy and DKIM alignment strictness respectively"], a: 3 },
  { section: 4, d: 4, t: 'mc', q: "Randomizing both source port (16 bits) and transaction ID (16 bits) gives a guess space of...", o: ["2^32 combinations","2^16 combinations","2^20 combinations","10^6 combinations"], a: 0 },
  { section: 4, d: 4, t: 'mc', q: "At 1000 guesses per second against a 2^31 average search, expected time is about...", o: ["2147 seconds","2147484 seconds (about 24.9 days)","214748 seconds","21474 seconds"], a: 1 },
  { section: 4, d: 4, t: 'mc', q: "With 3600 queries in an hour and a 60-second TTL, upstream authoritative fetches are about...", o: ["3600 fetches","600 fetches","60 fetches (one per TTL window)","1 fetch per day"], a: 2 },
  { section: 4, d: 4, t: 'mc', q: "Cache savings when 3600 client queries cause 60 upstream fetches is...", o: ["1.7 percent filtered","60 percent filtered","No measurable saving","98.3 percent filtered"], a: 3 },
  { section: 4, d: 4, t: 'mc', q: "An SPF evaluation finishes with 7 counted DNS lookups against the RFC 7208 limit of 10. The result is...", o: ["Within budget, so evaluation proceeds","Immediate permerror","Softfail by quota rule","Neutral by lookup count"], a: 0 },
  { section: 4, d: 4, t: 'mc', q: "DMARC p=quarantine with pct=10 applied to 500 failing messages quarantines about...", o: ["500 messages","50 messages","10 messages","450 messages"], a: 1 },
  { section: 4, d: 4, t: 'mc', q: "A DNSSEC RRSIG valid for 14 days spans how many seconds?", o: ["86400 seconds","3600 seconds","1209600 seconds","604800 seconds"], a: 2 },
  { section: 4, d: 4, t: 'mc', q: "Doubling TTL from 300 to 600 seconds at steady query rate (model: fetches inversely proportional to TTL) halves upstream fetches from 120 to...", o: ["90","240","120 unchanged","60"], a: 3 },
  { section: 4, d: 4, t: 'mc', q: "A zone with 100000 queries per day and 99 percent cache hits sends upstream about...", o: ["1000 queries","99000 queries","100 queries","100000 queries"], a: 0 },
  { section: 4, d: 4, t: 'mc', q: "A 16-bit transaction ID alone (no port randomization) gives an attacker only how many blind guesses per query name?", o: ["4294967296","65536","1000","255"], a: 1 },
  { section: 4, d: 5, t: 'mc', q: "DoH to a large public resolver trades a local-network leak for...", o: ["Plaintext queries on port 53","Slower TLS record encryption","Concentration of query visibility at that resolver operator","Loss of DNSSEC validation everywhere"], a: 2 },
  { section: 4, d: 5, t: 'mc', q: "DNSSEC without encryption still leaves...", o: ["Forged answers valid","Cache poisoning trivial","Mail unauthenticated","Query names visible to passive observers (integrity without confidentiality)"], a: 3 },
  { section: 4, d: 5, t: 'mc', q: "Mail forwarding typically breaks SPF because...", o: ["The forwarding IP is not listed for the original envelope domain","DKIM signatures are stripped","DMARC alignment is relaxed","MX records change"], a: 0 },
  { section: 4, d: 5, t: 'mc', q: "DKIM often survives forwarding when...", o: ["The forwarder rewrites the body","Signed headers and canonically hashed body parts remain unchanged","SPF passes at the final hop","The From domain is hidden"], a: 1 },
  { section: 4, d: 5, t: 'mc', q: "ARC (Authenticated Received Chain) lets intermediaries...", o: ["Encrypt message bodies","Replace DKIM keys","Seal the authentication results they observed so DMARC can use them downstream","Sign DNS records"], a: 2 },
  { section: 4, d: 5, t: 'mc', q: "A dangling CNAME to a deprovisioned service enables...", o: ["TLS downgrade","SAE guessing","Kerberos replay","Subdomain takeover by whoever claims the outer service"], a: 3 },
  { section: 4, d: 5, t: 'mc', q: "DMARC aggregate reports (rua) are sent...", o: ["To TXT-advertised mailboxes summarizing authentication results","Inline in every message","Over IKEv2","Inside certificates"], a: 0 },
  { section: 4, d: 5, t: 'mc', q: "DMARC cannot stop a lookalike-domain phish because...", o: ["Mail headers are encrypted","The lookalike domain is a different registered domain that can pass its own checks","Receivers ignore p=reject","SPF TXT records are secret"], a: 1 },
  { section: 4, d: 5, t: 'mc', q: "Strict alignment failure with relaxed alignment pass occurs when...", o: ["The IP matches exactly","The subject is empty","SPF or DKIM domain is a subdomain of the From organizational domain","The message is large"], a: 2 },
  { section: 4, d: 5, t: 'mc', q: "Combining DoT or DoH with DNSSEC validation gives a resolver client...", o: ["Encryption of zone signing keys","Mail authentication","Wi-Fi association security","Privacy on the stub-to-resolver leg plus integrity of answers"], a: 3 },
  // Section 5: Wi-Fi Security: WPA2, WPA3 and 802.1X (50)
  { section: 5, d: 1, t: 'mc', q: "An SSID is...", o: ["The human-readable network name clients select","The AP hardware serial number","A TLS certificate name","A DNS zone name"], a: 0 },
  { section: 5, d: 1, t: 'mc', q: "The BSSID identifies...", o: ["The whole extended service set only","A specific access point radio by MAC address","A client password","A CA root"], a: 1 },
  { section: 5, d: 1, t: 'mc', q: "Open Wi-Fi networks...", o: ["Always use SAE","Require 802.1X certificates","Offer no link encryption or authentication by design","Encrypt with WPA3 only"], a: 2 },
  { section: 5, d: 1, t: 'mc', q: "A WPA2-PSK network derives its PMK from...", o: ["The client MAC address alone","The AP serial number","A DNS TXT record","The shared passphrase and SSID"], a: 3 },
  { section: 5, d: 1, t: 'mc', q: "EAP is...", o: ["An authentication framework carried over 802.1X or other transports","An encryption cipher for frames","The Wi-Fi roaming update","The DNS mail protocol"], a: 0 },
  { section: 5, d: 1, t: 'mc', q: "MAC address filtering is weak because...", o: ["Filters need certificates","MAC addresses are sent in plaintext and easily spoofed","MACs are 128-bit secrets","Clients rotate MACs hourly by spec"], a: 1 },
  { section: 5, d: 1, t: 'mc', q: "In 802.11, a channel is...", o: ["An IP subnet","An IKE security association","A specific radio frequency slice the AP and client must share","A DNS zone cut"], a: 2 },
  { section: 5, d: 1, t: 'mc', q: "Roaming in one ESS lets a client...", o: ["Change passwords per AP","Disable encryption while moving","Mint certificates locally","Move between APs sharing an SSID and security settings"], a: 3 },
  { section: 5, d: 1, t: 'mc', q: "WPS PIN mode was flawed because...", o: ["The 8-digit PIN splits into halves attacked separately (design flaw)","It requires HTTPS","It uses SAE","It mandates certificates"], a: 0 },
  { section: 5, d: 1, t: 'mc', q: "Captive portals authenticate users...", o: ["Inside the 4-way handshake","Outside the link layer, after association, with web redirection","With IKE_SA_INIT","By DNSSEC validation"], a: 1 },
  { section: 5, d: 2, t: 'mc', q: "The WPA2 four-way handshake derives the PTK from...", o: ["Passphrase alone with no nonces","SSID and channel only","PMK, ANonce, SNonce and both MAC addresses","A captured certificate"], a: 2 },
  { section: 5, d: 2, t: 'mc', q: "In the four-way handshake, ANonce comes from...", o: ["The supplicant (client)","The RADIUS server ether","The DNS resolver","The authenticator (AP)"], a: 3 },
  { section: 5, d: 2, t: 'mc', q: "The GTK in WPA2...", o: ["Encrypts broadcast and multicast traffic for associated clients","Authenticates the AP certificate","Signs DNS answers","Replaces the PMK for unicast"], a: 0 },
  { section: 5, d: 2, t: 'mc', q: "EAPOL-Key messages in the four-way handshake carry...", o: ["Application data in plaintext","Nonces and MICs that confirm key installation","Mail headers","IKE DH values"], a: 1 },
  { section: 5, d: 2, t: 'mc', q: "SAE in WPA3 is based on...", o: ["Static RSA transport","WEP shared keys","The Dragonfly PAKE password-authenticated key exchange","Captive web forms"], a: 2 },
  { section: 5, d: 2, t: 'mc', q: "Protected management frames (802.11w) add...", o: ["Faster roaming scans","A second SSID","Longer passphrases by rule","Authenticated encryption for robust management frames such as deauth"], a: 3 },
  { section: 5, d: 2, t: 'mc', q: "A deauthentication attack...", o: ["Forges management frames to kick clients off the AP (without PMF)","Steals the passphrase hash","Forges DNSSEC chains","Replays Kerberos tickets"], a: 0 },
  { section: 5, d: 2, t: 'mc', q: "An evil twin attack...", o: ["Jams all channels legally","Stands up a rogue AP with the victim SSID to intercept clients","Renames the SSID secretly","Signs certificates with a root CA"], a: 1 },
  { section: 5, d: 2, t: 'mc', q: "The WPA2 PMKID attack captures a roaming identifier that enables...", o: ["Online SAE guessing","TLS downgrade","Offline passphrase guessing against the PMKID hash","DNS cache poisoning"], a: 2 },
  { section: 5, d: 2, t: 'mc', q: "Client isolation on an AP...", o: ["Disconnects the AP uplink","Encrypts DNS queries","Rotates the GTK hourly by spec","Blocks associated clients from reaching each other directly"], a: 3 },
  { section: 5, d: 3, t: 'mc', q: "In 802.1X, the supplicant, authenticator and authentication server are...", o: ["Client, AP or switch, and typically a RADIUS server","Server, client and DNS","CA, browser and root","AS, TGS and service"], a: 0 },
  { section: 5, d: 3, t: 'mc', q: "EAP-TLS mutual authentication uses...", o: ["One shared passphrase","Certificates on both supplicant and server","SAE commit frames","Open association only"], a: 1 },
  { section: 5, d: 3, t: 'mc', q: "PEAP security depends critically on...", o: ["Sending the inner password in plaintext","Skipping RADIUS","The client validating the tunnel server certificate before inner authentication","Using WPS PIN mode"], a: 2 },
  { section: 5, d: 3, t: 'mc', q: "WPA3 transition mode risks...", o: ["Excess encryption","Certificate expiry","DNSSEC failure","Downgrade paths where WPA2 clients still expose offline attacks"], a: 3 },
  { section: 5, d: 3, t: 'mc', q: "WPA3 requires protected management frames...", o: ["For WPA3-only associations, blunting forged deauth floods","Only on 2.4 GHz channels","Only for captive portals","Never, by spec"], a: 0 },
  { section: 5, d: 3, t: 'mc', q: "SAE commit and confirm exchange...", o: ["The password in plaintext","Finite-field elements proving password knowledge without sending the password","AP certificates","DH group 14 parameters"], a: 1 },
  { section: 5, d: 3, t: 'mc', q: "MACsec (802.1AE) protects Ethernet frames with...", o: ["SAE only","DNSSEC signatures","Authenticated encryption (GCM) plus an integrity check value per frame","A rotating SSID"], a: 2 },
  { section: 5, d: 3, t: 'mc', q: "MKA under 802.1X distributes...", o: ["Wi-Fi passphrases to clients","TLS tickets","DNSSEC keys","MACsec session keys among authenticated peers"], a: 3 },
  { section: 5, d: 3, t: 'mc', q: "A rogue-AP harvest works against PEAP when clients...", o: ["Accept any inner-server certificate without validation","Use EAP-TLS certificates","Require PMF","Roam on 5 GHz only"], a: 0 },
  { section: 5, d: 3, t: 'mc', q: "Band steering can hurt security when it...", o: ["Uses 5 GHz channels","Pushes clients to a weaker legacy band or SSID","Enables SAE","Requires certificates"], a: 1 },
  { section: 5, d: 4, t: 'mc', q: "A uniformly random 5-word Diceware passphrase (7776 words each) has about how much entropy?", o: ["About 51.7 bits","About 47 bits","About 64.6 bits","About 77 bits"], a: 2 },
  { section: 5, d: 4, t: 'mc', q: "A uniformly random 12-character lowercase passphrase has about how much entropy?", o: ["About 47 bits","About 64.6 bits","About 33 bits","About 56.4 bits"], a: 3 },
  { section: 5, d: 4, t: 'mc', q: "A uniformly random 10-digit numeric code has about how much entropy?", o: ["About 33.2 bits","About 26.6 bits","About 40 bits","About 20 bits"], a: 0 },
  { section: 5, d: 4, t: 'mc', q: "At 2 x 10^6 offline guesses per second, a 2^51.7 space takes on average (half space) about...", o: ["About 58 years","About 29 years","About 2.9 years","About 21 days"], a: 1 },
  { section: 5, d: 4, t: 'mc', q: "Non-overlapping 20 MHz 802.11 channels in 2.4 GHz are typically...", o: ["2, 7 and 12","1, 2 and 3","1, 6 and 11","6, 11 and 14 only"], a: 2 },
  { section: 5, d: 4, t: 'mc', q: "If a WPA2 capture allows 10^6 guesses per second, a 2^40 passphrase space falls worst-case in about...", o: ["About 1.27 days","About 127 days","About 3 hours","About 12.7 days"], a: 3 },
  { section: 5, d: 4, t: 'mc', q: "SAE online throttling at 1 guess per second against one passphrase gives an attacker 86400 guesses per day, which is 2^16.4. The daily guess count is...", o: ["86400","8640","864000","864"], a: 0 },
  { section: 5, d: 4, t: 'mc', q: "WPS PIN halves (4 digits, then 3 digits plus checksum) give a worst-case try count of about...", o: ["1000000 tries","11000 tries","1111 tries","100 tries"], a: 1 },
  { section: 5, d: 4, t: 'mc', q: "A 4-word Diceware space (7776^4) is about how many passphrases?", o: ["About 10^12","About 7.8 x 10^3","About 3.66 x 10^15","About 10^20"], a: 2 },
  { section: 5, d: 4, t: 'mc', q: "Doubling passphrase entropy by 1 bit...", o: ["Adds one character always","Halves crack time","No effect on search space","Doubles the search space"], a: 3 },
  { section: 5, d: 5, t: 'mc', q: "KRACK (2017) exploited 4-way key reinstallation to...", o: ["Force nonce reuse and decrypt or forge protected frames","Steal DNSSEC keys","Mint Kerberos tickets","Downgrade TLS to SSL 3.0"], a: 0 },
  { section: 5, d: 5, t: 'mc', q: "SAE gives forward secrecy that WPA2-PSK lacks because...", o: ["The SSID is hashed","Fresh ephemeral material per association bounds each session","GTKs are longer","PMF is optional"], a: 1 },
  { section: 5, d: 5, t: 'mc', q: "Enterprise 802.1X fails open to evil twins mainly when...", o: ["EAP-TLS is used correctly","RADIUS is on port 1812","Supplicants skip server-certificate validation inside the tunnel","Clients roam between APs"], a: 2 },
  { section: 5, d: 5, t: 'mc', q: "MACsec is hop-by-hop between adjacent MAC peers, so it differs from a VPN by...", o: ["Never encrypting payloads","Using no keys","Requiring Wi-Fi only","Protecting each link segment rather than end-to-end flows"], a: 3 },
  { section: 5, d: 5, t: 'mc', q: "A captive portal before authentication exposes users to...", o: ["Pre-authentication man-in-the-middle redirection and credential harvest","SAE brute force","DH downgrade","Token theft from Kerberos"], a: 0 },
  { section: 5, d: 5, t: 'mc', q: "PMF-protected networks still allow...", o: ["Forged deauth with valid MICs","Directed client jamming at the radio layer (availability loss, not forged deauth)","Offline SAE bypass","DNSSEC bypass"], a: 1 },
  { section: 5, d: 5, t: 'mc', q: "WPA3 transition mode remains weaker than WPA3-only because...", o: ["SAE is slower","Certificates expire","Attackers can steer victims onto the WPA2 side of the same SSID","Channels overlap"], a: 2 },
  { section: 5, d: 5, t: 'mc', q: "The correct fix for a validated PEAP evil twin is...", o: ["Longer SSIDs","Disabling PMF","Hiding the SSID","Pin and validate the RADIUS server certificate chain and hostname on supplicants"], a: 3 },
  { section: 5, d: 5, t: 'mc', q: "Offline dictionary resistance in SAE comes from the PAKE design where...", o: ["Each candidate password must be tested in a live protocol run with fresh elements","Hashes are unsalted and fast","The PMK is broadcast","Nonces are predictable"], a: 0 },
  { section: 5, d: 5, t: 'mc', q: "GTK rotation limits damage from...", o: ["Single-session keys of other clients","One compromised client key material for group traffic windows","Root CA compromise","DH group negotiation"], a: 1 },
  // Section 6: Identity: Kerberos, Tokens and Zero Trust (50)
  { section: 6, d: 1, t: 'mc', q: "In Kerberos, the authentication server (AS) issues...", o: ["TLS server certificates","DNSSEC signatures","Ticket-granting tickets (TGTs) after initial login","Wi-Fi passphrases"], a: 2 },
  { section: 6, d: 1, t: 'mc', q: "The Kerberos ticket-granting service (TGS) issues...", o: ["New user passwords","Root CA certificates","MX records","Service tickets for applications like file or print servers"], a: 3 },
  { section: 6, d: 1, t: 'mc', q: "Single sign-on means...", o: ["One authenticated identity reused across multiple applications","One password shared by all users","Logging in once per application","Disabling MFA after first login"], a: 0 },
  { section: 6, d: 1, t: 'mc', q: "OAuth 2.0 is primarily...", o: ["Password hashing standard","An authorization delegation framework using access tokens","A DNS security extension","A Wi-Fi key exchange"], a: 1 },
  { section: 6, d: 1, t: 'mc', q: "OpenID Connect adds to OAuth 2.0...", o: ["Faster Wi-Fi roaming","Email signing","An ID token with authenticated identity claims for the client","IPsec tunnels"], a: 2 },
  { section: 6, d: 1, t: 'mc', q: "Mutual TLS authenticates...", o: ["Only the server","Only via IP addresses","Password form posts","Both client and server with certificates"], a: 3 },
  { section: 6, d: 1, t: 'mc', q: "PKI trust rests on...", o: ["Trusted root anchors that let clients verify certificate chains","Secret server IP addresses","Hidden SSIDs","Longer domain names"], a: 0 },
  { section: 6, d: 1, t: 'mc', q: "Multifactor authentication combines factors from...", o: ["Repeated passwords only","Different categories such as knowledge, possession and inherence","Longer passwords only","Two email addresses only"], a: 1 },
  { section: 6, d: 1, t: 'mc', q: "A refresh token lets a client...", o: ["Read other users mail","Skip expiry checks","Obtain new access tokens without re-entering credentials (when protected)","Avert revocation"], a: 2 },
  { section: 6, d: 1, t: 'mc', q: "Short-lived access tokens limit damage because...", o: ["They never expire","They encrypt payloads","They replace certificates","Stolen tokens stop working quickly even before revocation propagates"], a: 3 },
  { section: 6, d: 2, t: 'mc', q: "A JWT has three Base64url parts...", o: ["Header, payload and signature","Key, message and MAC","Host, path and query","Nonce, ticket and key"], a: 0 },
  { section: 6, d: 2, t: 'mc', q: "An OIDC access-token lifetime is commonly...", o: ["Ten years","Minutes to hours, not months","Equal to the refresh token lifetime always","Zero, one use only by spec"], a: 1 },
  { section: 6, d: 2, t: 'mc', q: "A SAML assertion is...", o: ["An ESP packet","DNS RRset","An XML statement about identity and attributes signed by the IdP","Wi-Fi management frame"], a: 2 },
  { section: 6, d: 2, t: 'mc', q: "PKCE uses a code_challenge derived by...", o: ["Encrypting the password","Signing DNS records","Rotating the SSID","Hashing a fresh code_verifier (S256) sent later at token exchange"], a: 3 },
  { section: 6, d: 2, t: 'mc', q: "The OAuth 2.0 authorization-code flow suits...", o: ["Confidential clients that can keep a client secret","Any embedded device with no storage","Email clients without browsers","Routers without HTTPS"], a: 0 },
  { section: 6, d: 2, t: 'mc', q: "Client-credentials flow authenticates...", o: ["End users with passwords","A machine or service acting as itself, with no user","DNS resolvers","Kerberos principals only"], a: 1 },
  { section: 6, d: 2, t: 'mc', q: "OAuth scopes enforce...", o: ["Wi-Fi channels","DNS TTLs","Least-privilege permissions requested for a token","Certificate lifetimes"], a: 2 },
  { section: 6, d: 2, t: 'mc', q: "Token audience (aud) binding stops...", o: ["Clock skew errors","Password guessing","Packet fragmentation","A token minted for service A being replayed to service B"], a: 3 },
  { section: 6, d: 2, t: 'mc', q: "OCSP checks whether...", o: ["A certificate has been revoked near real time","The IP is routable","The password expired","The channel overlaps"], a: 0 },
  { section: 6, d: 2, t: 'mc', q: "A CRL is...", o: ["An encrypted token","A CA-signed list of revoked certificate serials","DNS zone file","Kerberos ticket cache"], a: 1 },
  { section: 6, d: 3, t: 'mc', q: "Kerberos defends against replay with...", o: ["Longer passwords only","Hidden SSIDs","Timestamps, authenticators and server replay caches","Plaintext tickets"], a: 2 },
  { section: 6, d: 3, t: 'mc', q: "Zero trust (NIST SP 800-207) requires...", o: ["One perimeter firewall only","Trust by network location alone","Monthly password changes only","Per-request authentication and authorization with least privilege, assuming breach"], a: 3 },
  { section: 6, d: 3, t: 'mc', q: "FIDO2/WebAuthn phishing resistance comes from...", o: ["Origin-bound public-key credentials that never send reusable secrets","Sending passwords over TLS","IP allowlists","Longer passphrases"], a: 0 },
  { section: 6, d: 3, t: 'mc', q: "In WebAuthn, the server stores...", o: ["The user password hash only","The credential public key, while the private key stays in the authenticator","A shared session secret","The DNSSEC key"], a: 1 },
  { section: 6, d: 3, t: 'mc', q: "ACME short-lived certificates (commonly 90 days) reduce...", o: ["Handshake latency in ms","DNS lookup counts","The window a compromised key or stale revocation stays useful","Wi-Fi channel width"], a: 2 },
  { section: 6, d: 3, t: 'mc', q: "Certificate Transparency logs are...", o: ["Encrypted key escrow","Private CA databases","DNS TXT records only","Append-only public logs of issued certificates for monitoring"], a: 3 },
  { section: 6, d: 3, t: 'mc', q: "Sender-constrained tokens (for example DPoP or mTLS binding) stop...", o: ["Stolen bearer tokens being replayed from another client","Token expiry","Clock skew","Certificate renewal"], a: 0 },
  { section: 6, d: 3, t: 'mc', q: "FAST armoring in Kerberos protects tickets with...", o: ["Plaintext AS exchanges","An armored tunnel keyed by a separate factor such as a PKINIT certificate","Static passwords","SNI hiding"], a: 1 },
  { section: 6, d: 3, t: 'mc', q: "IdP compromise is catastrophic because...", o: ["Certificates expire faster","DNSSEC breaks","One trusted issuer can mint assertions for every relying service","Wi-Fi channels collide"], a: 2 },
  { section: 6, d: 3, t: 'mc', q: "Short access-token lifetimes mitigate IdP or token theft by...", o: ["Encrypting tokens at rest","Removing the IdP","Disabling refresh rotation","Bounding the usable window of any leaked credential"], a: 3 },
  { section: 6, d: 4, t: 'mc', q: "A TGT issued at 09:00 with a 10-hour lifetime expires at...", o: ["19:00","18:00","20:00","09:00 next day"], a: 0 },
  { section: 6, d: 4, t: 'mc', q: "At 14:00, remaining validity of a TGT expiring at 19:00 is...", o: ["240 minutes","300 minutes","360 minutes","600 minutes"], a: 1 },
  { section: 6, d: 4, t: 'mc', q: "A client clock 240 seconds fast against a 300-second Kerberos skew tolerance passes with margin...", o: ["40 seconds","240 seconds","60 seconds","300 seconds"], a: 2 },
  { section: 6, d: 4, t: 'mc', q: "An access token with iat 1000 and exp 4600 seconds lives for...", o: ["4600 seconds","5600 seconds","1000 seconds","3600 seconds (60 minutes)"], a: 3 },
  { section: 6, d: 4, t: 'mc', q: "What is the ML-KEM-512 public-key size in FIPS 203?", o: ["800 bytes","1184 bytes","1568 bytes","768 bytes"], a: 0 },
  { section: 6, d: 4, t: 'mc', q: "What is the ML-KEM-1024 ciphertext size in FIPS 203?", o: ["1088 bytes","1568 bytes","800 bytes","1184 bytes"], a: 1 },
  { section: 6, d: 4, t: 'mc', q: "A certificate issued 1 January 2025 with 90-day validity expires on...", o: ["31 March 2025","2 April 2025","1 April 2025","1 May 2025"], a: 2 },
  { section: 6, d: 4, t: 'mc', q: "Refresh-token rotation reuse detection works by...", o: ["Extending expiry silently","Sharing tokens across clients","Disabling audiences","Invalidating the token family when an already-rotated token reappears"], a: 3 },
  { section: 6, d: 4, t: 'mc', q: "The Kerberos skew window of 5 minutes equals how many seconds?", o: ["300 seconds","60 seconds","500 seconds","30 seconds"], a: 0 },
  { section: 6, d: 4, t: 'mc', q: "Moving expiry from 4600 to 8200 (iat fixed at 1000) extends lifetime to...", o: ["8200 seconds","7200 seconds","6200 seconds","3600 seconds"], a: 1 },
  { section: 6, d: 5, t: 'mc', q: "Using an OAuth access token as the OIDC ID token is unsafe because...", o: ["ID tokens are longer","APIs reject JWTs","Access tokens are opaque to clients and meant for APIs, not identity proof","Clients cannot read exp"], a: 2 },
  { section: 6, d: 5, t: 'mc', q: "SAML signature wrapping exploits...", o: ["Expired certificates","DNS cache TTLs","Wi-Fi PMF gaps","Parsers validating one signature while applications read a different unsigned element"], a: 3 },
  { section: 6, d: 5, t: 'mc', q: "Hybrid PQ key exchange (for example X25519 plus ML-KEM) in TLS protects...", o: ["Recorded traffic against both classical and future quantum attacks during migration","Only certificates","Only DNS names","Wi-Fi passphrases"], a: 0 },
  { section: 6, d: 5, t: 'mc', q: "Passkey lifecycle security improves when...", o: ["Passwords are shared","Private keys are device-bound per origin and revocable per credential","Servers store private keys","Origins are ignored"], a: 1 },
  { section: 6, d: 5, t: 'mc', q: "Workload identity with hours-lived mTLS certificates beats static API keys by...", o: ["Longer key lifetimes","Shared team secrets","Rotating credentials automatically and binding identity to the running workload","Plaintext storage"], a: 2 },
  { section: 6, d: 5, t: 'mc', q: "Zero-trust migration failure mode is...", o: ["Per-request auth checks","Short token lifetimes","mTLS between services","Keeping implicit location trust while renaming the firewall policy"], a: 3 },
  { section: 6, d: 5, t: 'mc', q: "Bearer-token replay from an attacker laptop is blunted by...", o: ["mTLS or DPoP sender constraint plus short lifetimes and audience checks","Longer lifetimes","Hiding token endpoints","Disabling revocation"], a: 0 },
  { section: 6, d: 5, t: 'mc', q: "Federation trust between an IdP and SP is established by...", o: ["IP allowlists alone","Exchanging signed metadata and keys over a trusted channel","Shared passwords","Open redirects"], a: 1 },
  { section: 6, d: 5, t: 'mc', q: "Session fixation against SSO is prevented by...", o: ["Reusing pre-login tokens","Long refresh lifetimes","Issuing fresh tokens bound to the authenticated session after login","Skipping state checks"], a: 2 },
  { section: 6, d: 5, t: 'mc', q: "Least-privilege scopes fail open when tokens...", o: ["Expire in minutes","Restrict audiences","Rotate on use","Carry broad scopes copied from login consent to every API call"], a: 3 },
);
window.OPEN_POOL.push(
  {
    "section": 1,
    "q": "An attacker tries every key in a 40-bit space at 10^9 guesses per second. How long is the worst case, and how long is the expected (average) case?",
    "maxScore": 10,
    "steps": [
      "Compute the space: 2^40 = 1099511627776 keys.",
      "Worst case: divide by 10^9 guesses per second to get about 1099.5 seconds.",
      "Average case: halve the space on expectation, giving about 549.8 seconds.",
      "Convert to minutes and conclude: about 18.3 minutes worst case, about 9.2 minutes on average."
    ],
    "components": [
      "Keyspace value 2^40 computed",
      "Worst-case time in seconds",
      "Average-case time via halving",
      "Both times converted to minutes with a verdict"
    ],
    "criteria": [
      "Correct keyspace arithmetic (3 pts)",
      "Correct worst-case division (3 pts)",
      "Correct average-case halving (2 pts)",
      "Unit conversion and security verdict (2 pts)"
    ],
    "solution": "The space is 2^40 = 1099511627776 keys. At 10^9 guesses per second the exhaustive worst case is 1099511627776 / 10^9 = about 1099.5 seconds, which is 1099.5 / 60 = about 18.3 minutes. The expected find is halfway through the space: about 549.8 seconds, or about 9.2 minutes. Either way a 40-bit secret offers no meaningful resistance at this rate."
  },
  {
    "section": 1,
    "q": "A clinic sends patient telemetry in plaintext over open Wi-Fi and accepts unsigned firmware updates. Name the violated property for each failure and the matching fix.",
    "maxScore": 10,
    "steps": [
      "Plaintext telemetry on open Wi-Fi: confidentiality fails to passive eavesdropping. Fix: TLS or WPA3 link encryption end to end.",
      "Unsigned firmware updates: integrity and authenticity fail to tampering. Fix: signed images verified before install.",
      "State the attacker position needed for each: any radio listener for the first, any path intermediary for the second.",
      "Conclude both failures are preventable with standard mechanisms, no obscurity needed."
    ],
    "components": [
      "Confidentiality failure named for telemetry",
      "Integrity failure named for updates",
      "Matching fix for each failure",
      "Attacker position stated for each"
    ],
    "criteria": [
      "Telemetry analysis correct (3 pts)",
      "Update analysis correct (3 pts)",
      "Fixes matched to failures (2 pts)",
      "Attacker position and conclusion (2 pts)"
    ],
    "solution": "Telemetry in plaintext over open Wi-Fi violates confidentiality: any passive radio listener reads it, and the fix is encryption in transit (TLS end to end and WPA3 on the link). Unsigned firmware violates integrity and authenticity: an active intermediary can swap the image, and the fix is a publisher signature verified on the device before install. The first attack needs only listening position; the second needs path position plus a missing verification step."
  },
  {
    "section": 1,
    "q": "A link has a 1500-byte IP MTU. With 20-byte IPv4 and 20-byte TCP headers, what is the largest TCP payload per packet, and how many packets carry a 10000-byte file?",
    "maxScore": 10,
    "steps": [
      "Subtract headers from the MTU: 1500 - 20 - 20 = 1460 bytes of TCP payload.",
      "Divide the file: 10000 / 1460 = 6.85, so round up to 7 packets.",
      "Check the split: 6 full packets carry 8760 bytes, the last carries 1240 bytes.",
      "Total IP bytes on the wire: 7 x 1500 = 10500 bytes."
    ],
    "components": [
      "Payload size 1460 bytes derived",
      "Packet count 7 by rounding up",
      "Final partial packet size 1240 bytes",
      "Total wire bytes 10500 stated"
    ],
    "criteria": [
      "Header subtraction correct (4 pts)",
      "Packet count rounding correct (2 pts)",
      "Remainder packet computed (2 pts)",
      "Wire total and units stated (2 pts)"
    ],
    "solution": "Each packet carries 1500 - 20 - 20 = 1460 payload bytes. A 10000-byte file needs ceil(10000 / 1460) = 7 packets: six full packets (8760 bytes) plus a final packet of 1240 bytes. On the wire the seven IP packets total 7 x 1500 = 10500 bytes, so 500 bytes of the transfer are IP and TCP headers."
  },
  {
    "section": 2,
    "q": "Round-trip time is 120 ms. From the opening SYN, how long until the first encrypted application byte under TLS 1.2 and under TLS 1.3? How much does TLS 1.3 save?",
    "maxScore": 10,
    "steps": [
      "TCP open costs 1 RTT: 120 ms for both versions.",
      "TLS 1.2 adds 2 RTT of handshake flights: 240 ms, for a 360 ms total.",
      "TLS 1.3 adds 1 RTT: 120 ms, for a 240 ms total.",
      "Saving: 360 - 240 = 120 ms, which is one third (33.3 percent) of the TLS 1.2 total."
    ],
    "components": [
      "TCP cost separated for both",
      "TLS 1.2 total 360 ms",
      "TLS 1.3 total 240 ms",
      "Saving 120 ms and 33.3 percent stated"
    ],
    "criteria": [
      "TCP round trip accounted (2 pts)",
      "TLS 1.2 total correct (3 pts)",
      "TLS 1.3 total correct (3 pts)",
      "Saving in ms and percent (2 pts)"
    ],
    "solution": "TCP setup takes 1 RTT = 120 ms in both cases. TLS 1.2 then needs 2 RTT (240 ms), reaching first encrypted data at 120 + 240 = 360 ms from the SYN. TLS 1.3 needs 1 RTT (120 ms), reaching it at 120 + 120 = 240 ms. TLS 1.3 therefore saves 120 ms, one third of the TLS 1.2 total at this RTT."
  },
  {
    "section": 2,
    "q": "Parse the cipher suite TLS_ECDHE_ECDSA_WITH_CHACHA20_POLY1305_SHA256. State the key exchange, the authentication, the record cipher, and whether forward secrecy holds.",
    "maxScore": 10,
    "steps": [
      "ECDHE: ephemeral elliptic-curve Diffie-Hellman key agreement for this session.",
      "ECDSA: the server authenticates the exchange with its ECDSA signing key.",
      "CHACHA20_POLY1305: AEAD record encryption with ChaCha20 and a Poly1305 tag; SHA256 is the PRF and handshake hash.",
      "Forward secrecy holds: session keys derive from ephemeral ECDHE secrets, not from the long-term signing key."
    ],
    "components": [
      "ECDHE key exchange identified",
      "ECDSA authentication identified",
      "ChaCha20-Poly1305 AEAD identified",
      "Forward-secrecy verdict with reason"
    ],
    "criteria": [
      "Key exchange parsed (3 pts)",
      "Authentication parsed (2 pts)",
      "Record cipher parsed (3 pts)",
      "Forward-secrecy verdict justified (2 pts)"
    ],
    "solution": "ECDHE means fresh ephemeral elliptic-curve Diffie-Hellman for each session, giving forward secrecy. ECDSA means the server signs the exchange with an ECDSA key from its certificate. CHACHA20_POLY1305 means records use ChaCha20 encryption with a Poly1305 authentication tag, and SHA256 feeds the key derivation and transcript hash. Because the session secret comes from the ephemeral exchange, later theft of the signing key cannot decrypt recorded sessions."
  },
  {
    "section": 2,
    "q": "An attacker records two TLS 1.2 sessions, one RSA key transport and one ECDHE, then steals the server long-term key a year later. What happens to each recording?",
    "maxScore": 10,
    "steps": [
      "RSA transport: the premaster was encrypted to the long-term RSA key, recoverable from the recording plus stolen key.",
      "Re-derive the RSA session keys from the recovered premaster and decrypt the whole recording.",
      "ECDHE: session secrets depended on ephemeral values never stored with the long-term key, so recordings stay secret.",
      "Verdict: only the RSA-transport recording falls; disable static RSA transport."
    ],
    "components": [
      "RSA recording decryption explained",
      "Premaster recovery step stated",
      "ECDHE recordings remain secret with reason",
      "Configuration verdict stated"
    ],
    "criteria": [
      "RSA failure mechanism correct (3 pts)",
      "Key re-derivation step correct (3 pts)",
      "ECDHE survival explained (2 pts)",
      "Remediation verdict (2 pts)"
    ],
    "solution": "In RSA key transport the client generated the premaster secret and encrypted it to the server long-term RSA public key. Anyone holding the recording and the stolen private key recovers that premaster, re-derives the session keys, and decrypts the session. ECDHE sessions used per-session ephemeral secrets that were erased, so the stolen signing or decryption key does not reveal them. The fix is to require (EC)DHE suites and remove static RSA transport."
  },
  {
    "section": 3,
    "q": "Using the lesson ESP tunnel model (62 bytes overhead, 1500-byte outer MTU), a 3000-byte inner datagram is tunnelled. How many outer packets are needed and how many wire bytes result?",
    "maxScore": 10,
    "steps": [
      "Maximum inner bytes per outer packet: 1500 - 62 = 1438 bytes.",
      "Packets needed: ceil(3000 / 1438) = 3, since 2 packets carry only 2876 bytes.",
      "Split: 1438 + 1438 + 124 inner bytes; outer sizes are 1500, 1500 and 186 bytes.",
      "Total wire bytes: 1500 + 1500 + 186 = 3186 bytes, of which 186 bytes are ESP-model overhead (3 x 62)."
    ],
    "components": [
      "Per-packet inner capacity 1438 derived",
      "Fragment count 3 justified",
      "Inner split 1438, 1438, 124 stated",
      "Total wire bytes 3186 stated"
    ],
    "criteria": [
      "Capacity subtraction correct (3 pts)",
      "Fragment count correct (3 pts)",
      "Split sizes correct (2 pts)",
      "Wire total arithmetic (2 pts)"
    ],
    "solution": "Each 1500-byte outer packet carries 1500 - 62 = 1438 inner bytes. A 3000-byte datagram needs ceil(3000 / 1438) = 3 packets, split as 1438, 1438 and 124 inner bytes. The outer sizes are 1500, 1500 and 124 + 62 = 186 bytes, totalling 3186 wire bytes. Overhead is 3 x 62 = 186 bytes over the 3000-byte inner datagram."
  },
  {
    "section": 3,
    "q": "For a gateway-to-gateway ESP tunnel, state what a transit-path observer can and cannot learn, versus the same traffic in transport mode.",
    "maxScore": 10,
    "steps": [
      "Tunnel mode: observer sees outer gateway addresses, packet sizes and timing only.",
      "Tunnel mode hides inner source and destination addresses and all payload plaintext.",
      "Transport mode: observer sees the true endpoint addresses, though payload stays encrypted.",
      "Conclusion: tunnel mode leaks less metadata; neither mode hides sizes or timing."
    ],
    "components": [
      "Tunnel observer view stated",
      "Hidden inner addresses stated",
      "Transport endpoint exposure stated",
      "Residual size and timing leak noted"
    ],
    "criteria": [
      "Tunnel visibility correct (3 pts)",
      "Address hiding correct (3 pts)",
      "Transport contrast correct (2 pts)",
      "Residual leak and conclusion (2 pts)"
    ],
    "solution": "In tunnel mode a transit observer sees only the outer IP header between the two gateways, plus packet sizes and timing; the inner IP addresses and payload are hidden inside ESP. In transport mode the observer sees the real endpoint IP addresses in the preserved header, while the payload remains encrypted. Both modes still leak traffic-analysis metadata such as sizes, timing and outer endpoints."
  },
  {
    "section": 3,
    "q": "A site must run IPsec across NATs that rewrite source addresses. AH or ESP? Justify using what each integrity check covers.",
    "maxScore": 10,
    "steps": [
      "AH integrity covers immutable IP header fields including source and destination addresses.",
      "NAT rewriting those addresses invalidates the AH check, so packets fail verification.",
      "ESP integrity covers only the ESP header, ciphertext and trailer, which NAT does not rewrite.",
      "Choose ESP with NAT-T on UDP 4500 so IKE and ESP survive address translation."
    ],
    "components": [
      "AH coverage of IP addresses stated",
      "NAT invalidation explained",
      "ESP coverage contrasted",
      "ESP plus NAT-T choice justified"
    ],
    "criteria": [
      "AH coverage correct (3 pts)",
      "NAT failure mechanism (3 pts)",
      "ESP suitability explained (2 pts)",
      "Final protocol choice (2 pts)"
    ],
    "solution": "AH computes its integrity check value over immutable IP header fields, including source and destination addresses. A NAT that rewrites those addresses changes the covered data, so the check fails and AH packets are dropped. ESP authenticates only the ESP header, encrypted payload and trailer, which NAT leaves alone, and NAT-T further wraps traffic in UDP 4500. ESP with NAT-T is therefore the working choice across NATs."
  },
  {
    "section": 4,
    "q": "Domain example.org publishes DMARC p=reject. Judge three messages: (a) SPF pass with alignment, DKIM fail; (b) SPF fail, DKIM pass with alignment; (c) both fail. Give each verdict.",
    "maxScore": 10,
    "steps": [
      "DMARC passes when SPF or DKIM passes with From-domain alignment; either one suffices.",
      "Message (a): aligned SPF pass makes DMARC pass, so accept despite the DKIM failure.",
      "Message (b): aligned DKIM pass makes DMARC pass, so accept despite the SPF failure.",
      "Message (c): neither passes with alignment, so p=reject applies and the receiver rejects."
    ],
    "components": [
      "Pass rule (either mechanism) stated",
      "Message (a) verdict accept",
      "Message (b) verdict accept",
      "Message (c) verdict reject with policy"
    ],
    "criteria": [
      "DMARC pass rule correct (3 pts)",
      "Case (a) judged correctly (2 pts)",
      "Case (b) judged correctly (2 pts)",
      "Case (c) judged with p=reject (3 pts)"
    ],
    "solution": "DMARC authentication succeeds if SPF or DKIM succeeds with alignment to the RFC 5322 From domain; one aligned pass is enough. Message (a) passes through aligned SPF, so it is accepted even though DKIM failed. Message (b) passes through aligned DKIM, so it is accepted even though SPF failed. Message (c) has no aligned pass, so the published p=reject policy tells receivers to reject it."
  },
  {
    "section": 4,
    "q": "A resolver receives 3600 queries per hour spread evenly for one name with a 60-second TTL. How many upstream fetches occur, and what percentage of queries avoids the authority?",
    "maxScore": 10,
    "steps": [
      "One upstream fetch fills the cache for each 60-second TTL window.",
      "Windows per hour: 3600 seconds / 60 seconds = 60 fetches.",
      "Cache-served queries: 3600 - 60 = 3540 queries.",
      "Filtered percentage: 3540 / 3600 = 98.33 percent answered without contacting the authority."
    ],
    "components": [
      "Fetch count 60 derived from TTL windows",
      "Cache-served count 3540",
      "Percentage 98.33 percent computed",
      "Model assumption (even spread) stated"
    ],
    "criteria": [
      "Window division correct (3 pts)",
      "Fetch count correct (3 pts)",
      "Served count and percentage (2 pts)",
      "Assumption stated (2 pts)"
    ],
    "solution": "With queries spread evenly and a 60-second TTL, the resolver fetches once per TTL window: 3600 / 60 = 60 upstream fetches per hour. The remaining 3600 - 60 = 3540 queries are answered from cache. That is 3540 / 3600 = 98.33 percent filtered, under the even-spread model where every window contains at least one query."
  },
  {
    "section": 4,
    "q": "A resolver randomizes source port (16 bits) and transaction ID (16 bits). How large is the blind-guess space, and at 10000 guesses per second how long is the expected search?",
    "maxScore": 10,
    "steps": [
      "Port space: 2^16 = 65536 source ports; ID space: 2^16 = 65536 transaction IDs.",
      "Combined space: 65536 x 65536 = 2^32 = 4294967296 guesses.",
      "Expected search is half the space: 2147483648 guesses.",
      "Time at 10000 per second: 2147483648 / 10000 = about 214748 seconds, about 2.49 days."
    ],
    "components": [
      "Combined space 2^32 value stated",
      "Expected half-space stated",
      "Division to seconds completed",
      "Days conversion with verdict"
    ],
    "criteria": [
      "Space multiplication correct (3 pts)",
      "Expected value halving (2 pts)",
      "Time division correct (3 pts)",
      "Conversion and conclusion (2 pts)"
    ],
    "solution": "The attacker must match the randomized source port and transaction ID together: 2^16 x 2^16 = 2^32 = 4294967296 combinations. The expected number of guesses is half that, 2147483648. At 10000 guesses per second that takes about 214748 seconds, which is 214748 / 86400 = about 2.49 days of sustained blind guessing for one name, before race and rate-limit obstacles."
  },
  {
    "section": 5,
    "q": "A user picks 4 words uniformly from a 7776-word Diceware list. Compute the entropy in bits, the space size, and the average offline crack time at 2 x 10^6 guesses per second.",
    "maxScore": 10,
    "steps": [
      "Bits per word: log2(7776) is about 12.92 bits; four words give about 51.7 bits.",
      "Space size: 7776^4 is about 3.66 x 10^15 passphrases.",
      "Average search tries half the space: about 1.83 x 10^15 guesses.",
      "Time: 1.83 x 10^15 / (2 x 10^6) is about 9.15 x 10^8 seconds, about 29 years."
    ],
    "components": [
      "Entropy about 51.7 bits computed via log2",
      "Space about 3.66 x 10^15 stated",
      "Average half-space used",
      "Time about 29 years with units"
    ],
    "criteria": [
      "Logarithm and bits correct (3 pts)",
      "Space exponentiation correct (3 pts)",
      "Average-case halving applied (2 pts)",
      "Time conversion correct (2 pts)"
    ],
    "solution": "Each word contributes log2(7776) = about 12.92 bits, so four uniform words carry about 4 x 12.92 = 51.7 bits. The space is 7776^4 = about 3.66 x 10^15 passphrases, matching 2^51.7. An offline attacker at 2 x 10^6 guesses per second needs on average half the space, about 1.83 x 10^15 guesses, taking about 9.15 x 10^8 seconds or roughly 29 years."
  },
  {
    "section": 5,
    "q": "Explain why a captured WPA2 four-way handshake enables offline passphrase guessing, naming the PTK inputs, and contrast SAE.",
    "maxScore": 10,
    "steps": [
      "PTK (48 bytes) derives from PMK, ANonce, SNonce, AP MAC and client MAC via the PRF; PMK derives from passphrase and SSID.",
      "The handshake MIC is computed under a PTK-derived key, so a capture gives an offline verifier for each candidate passphrase.",
      "Attacker tests candidates entirely offline at GPU speed; no further AP interaction is needed.",
      "SAE prevents this: each candidate requires a live PAKE run with the peer, throttled online."
    ],
    "components": [
      "PTK inputs named correctly",
      "PMK derivation from passphrase and SSID stated",
      "Offline verifier role of the MIC explained",
      "SAE live-interaction contrast stated"
    ],
    "criteria": [
      "PTK inputs correct (3 pts)",
      "Offline guessing mechanism (3 pts)",
      "Verifier logic explained (2 pts)",
      "SAE contrast correct (2 pts)"
    ],
    "solution": "The 48-byte pairwise transient key is derived by a PRF from the PMK, both nonces and both MAC addresses, and the PMK itself comes from the passphrase and SSID. A captured handshake therefore contains everything needed to test passphrase candidates offline: derive the candidate PMK and PTK and check the MIC. SAE (Dragonfly PAKE) removes the offline verifier, because each password guess must be completed in a live exchange with fresh peer elements."
  },
  {
    "section": 5,
    "q": "A hospital needs staff Wi-Fi that resists evil twins and offline cracking. Choose between WPA3-Personal SAE, WPA3-Enterprise EAP-TLS, and legacy PEAP without server validation. Justify the choice.",
    "maxScore": 10,
    "steps": [
      "Reject PEAP without validation: clients will hand credentials to a rogue authenticator with any certificate.",
      "EAP-TLS gives mutual certificate authentication, so a rogue AP cannot complete the exchange.",
      "SAE also resists offline and rogue-AP harvesting for personal-scale deployments and needs no PKI.",
      "Pick WPA3-Enterprise EAP-TLS for staff devices with managed certificates; keep PMF required on all choices."
    ],
    "components": [
      "Unvalidated PEAP rejection justified",
      "EAP-TLS mutual authentication credited",
      "SAE offline and rogue resistance credited",
      "Final selection with PMF requirement stated"
    ],
    "criteria": [
      "PEAP flaw analysis (3 pts)",
      "EAP-TLS analysis (3 pts)",
      "SAE analysis (2 pts)",
      "Decision and PMF conclusion (2 pts)"
    ],
    "solution": "PEAP that skips server-certificate validation is unsafe: an evil twin with any certificate terminates the tunnel and harvests the inner credentials. EAP-TLS authenticates both supplicant and server with certificates, so the rogue cannot complete mutual authentication. SAE resists offline guessing and rogue harvesting without PKI, suiting personal networks. For managed staff devices the hospital should deploy WPA3-Enterprise with EAP-TLS and required protected management frames."
  },
  {
    "section": 6,
    "q": "A Kerberos TGT is issued at 09:00 with a 10-hour lifetime. At 14:00 the client clock is 240 seconds fast (tolerance 300 seconds). Is the TGT usable, when does it expire, and how much validity remains?",
    "maxScore": 10,
    "steps": [
      "Expiry: 09:00 plus 10 hours is 19:00 the same day.",
      "Remaining at 14:00: 19:00 minus 14:00 is 5 hours, or 300 minutes.",
      "Skew check: 240 seconds fast is within the 300-second tolerance, with 60 seconds of margin.",
      "Verdict: usable now; renew or fetch service tickets before 19:00, and fix the client clock."
    ],
    "components": [
      "Expiry time 19:00 computed",
      "Remaining validity 300 minutes stated",
      "Skew margin 60 seconds computed",
      "Usable verdict with renewal guidance"
    ],
    "criteria": [
      "Expiry arithmetic correct (3 pts)",
      "Remaining time correct (3 pts)",
      "Skew comparison correct (2 pts)",
      "Verdict and guidance (2 pts)"
    ],
    "solution": "The TGT expires at 09:00 + 10 hours = 19:00. At 14:00 the remaining validity is 5 hours = 300 minutes. The client clock is 240 seconds fast against a 300-second tolerance, leaving 60 seconds of margin, so timestamps are still accepted. The ticket is usable now, but the client should obtain service tickets before 19:00 and correct its clock before the margin vanishes."
  },
  {
    "section": 6,
    "q": "Design the PKCE protection for a mobile OAuth client: show how the code_challenge and code_verifier stop authorization-code interception.",
    "maxScore": 10,
    "steps": [
      "Client generates a fresh high-entropy code_verifier and computes code_challenge = BASE64URL(SHA256(verifier)) for S256.",
      "The authorization request carries the challenge; the code returns through the redirect, possibly via an intercepted custom scheme.",
      "At the token endpoint the client presents the verifier; the server hashes it and compares with the stored challenge.",
      "An interceptor holding only the code cannot redeem it without the verifier, which never travels in the front channel."
    ],
    "components": [
      "Verifier generation and S256 challenge stated",
      "Challenge carried in authorization request",
      "Verifier check at token endpoint explained",
      "Interceptor failure concluded"
    ],
    "criteria": [
      "Challenge construction correct (3 pts)",
      "Flow placement correct (3 pts)",
      "Server comparison explained (2 pts)",
      "Threat conclusion correct (2 pts)"
    ],
    "solution": "The mobile client creates a fresh secret code_verifier, hashes it with SHA256, and sends only the Base64url challenge with the authorization request. The authorization code comes back through the redirect channel, which on mobile platforms can be intercepted by another app. At token exchange the client presents the verifier over the back channel; the server hashes it and compares with the challenge. The interceptor has the code but not the verifier, so the redemption fails."
  },
  {
    "section": 6,
    "q": "Tabulate ML-KEM-512, ML-KEM-768 and ML-KEM-1024 public-key and ciphertext sizes from FIPS 203, then size a hybrid X25519 plus ML-KEM-768 TLS key share.",
    "maxScore": 10,
    "steps": [
      "ML-KEM-512: public key 800 bytes, ciphertext 768 bytes.",
      "ML-KEM-768: public key 1184 bytes, ciphertext 1088 bytes.",
      "ML-KEM-1024: public key 1568 bytes, ciphertext 1568 bytes.",
      "Hybrid ClientHello share: X25519 public value (32 bytes used as the share size in this model) plus ML-KEM ciphertext 1088 bytes is about 1120 bytes."
    ],
    "components": [
      "ML-KEM-512 sizes correct (800 and 768)",
      "ML-KEM-768 sizes correct (1184 and 1088)",
      "ML-KEM-1024 sizes correct (1568 and 1568)",
      "Hybrid share total about 1120 bytes computed"
    ],
    "criteria": [
      "512 row correct (3 pts)",
      "768 row correct (3 pts)",
      "1024 row correct (2 pts)",
      "Hybrid arithmetic correct (2 pts)"
    ],
    "solution": "FIPS 203 sizes are: ML-KEM-512 with 800-byte public keys and 768-byte ciphertexts; ML-KEM-768 with 1184-byte public keys and 1088-byte ciphertexts; ML-KEM-1024 with 1568-byte public keys and 1568-byte ciphertexts. A hybrid X25519 plus ML-KEM-768 client key share adds the 32-byte X25519 public value to the 1088-byte ML-KEM ciphertext, about 1120 bytes on the wire, which both endpoints must handle during migration."
  },
  {
    "section": 6,
    "q": "Outline a zero-trust design for internal APIs using mTLS workload identity, short audience-bound tokens and per-request authorization. State what replaces network-location trust.",
    "maxScore": 10,
    "steps": [
      "Every workload gets a short-lived SPIFFE-style mTLS certificate; connections authenticate machine identity on each hop.",
      "Callers obtain access tokens scoped to one API audience (aud) with minutes-scale lifetimes.",
      "Each request is authorized against identity, device or workload posture and scope, assuming the network is hostile.",
      "Network location grants nothing by itself; verified identity plus per-request policy replaces perimeter trust."
    ],
    "components": [
      "mTLS workload identity step present",
      "Audience-bound short token step present",
      "Per-request authorization stated",
      "Location-trust replacement concluded"
    ],
    "criteria": [
      "Workload identity correct (3 pts)",
      "Token design correct (3 pts)",
      "Per-request policy correct (2 pts)",
      "Zero-trust conclusion (2 pts)"
    ],
    "solution": "Each workload receives a short-lived mTLS certificate so every hop authenticates machine identity mutually. Callers request access tokens bound to a single API audience with lifetimes of minutes, and gateways verify identity, posture and scope on every request. Segmentation assumes breach, so lateral movement still needs fresh credentials. Verified identity and per-request policy fully replace trust based on being inside the network perimeter."
  },
  {
    "section": 6,
    "q": "A JWT has iat 1000, exp 4600, aud api-files and a trusted issuer signature. Judge the token at time 4000 and at time 5000, giving remaining validity or expiry overrun.",
    "maxScore": 10,
    "steps": [
      "Lifetime: exp - iat = 4600 - 1000 = 3600 seconds (60 minutes).",
      "At 4000 the token is inside its window with 4600 - 4000 = 600 seconds remaining; accept if aud and signature check out for this API.",
      "At 5000 the token is 5000 - 4600 = 400 seconds past expiry; reject despite the valid signature.",
      "Conclusion: signature proves origin, but exp alone decides freshness at each check."
    ],
    "components": [
      "Lifetime 3600 seconds computed",
      "Time-4000 verdict with 600 seconds remaining",
      "Time-5000 verdict with 400 seconds overrun",
      "Signature versus expiry roles distinguished"
    ],
    "criteria": [
      "Lifetime arithmetic (3 pts)",
      "Valid-case judgment (2 pts)",
      "Expired-case judgment (3 pts)",
      "Origin versus freshness conclusion (2 pts)"
    ],
    "solution": "The token lifetime is 4600 - 1000 = 3600 seconds. At time 4000 it is still valid with 600 seconds remaining, so the API accepts it when audience and issuer signature verify. At time 5000 it expired 400 seconds ago, so the API rejects it even though the signature is genuine. The signature proves who issued the token; the exp claim alone decides whether it is still fresh."
  }
);
