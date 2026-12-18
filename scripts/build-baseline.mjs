/**
 * Build the generic `intune-baseline` framework folder from the
 * `cyber-essentials` source tree, without modifying the source.
 *
 * - Copies every policy, with new GUIDs
 * - Renames display names from `CE-...` to `${PREFIX}-...`
 * - Removes Cyber Essentials wording from names, tags and descriptions
 * - Creates an (empty) folder for every other Intune policy type Nerdio can sync
 *
 * Usage: node scripts/build-baseline.mjs
 * Change FRAMEWORK / PREFIX below to rename the pack, then re-run.
 */
import { randomUUID } from "node:crypto";
import {
	existsSync,
	mkdirSync,
	readFileSync,
	readdirSync,
	rmSync,
	statSync,
	writeFileSync,
} from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const FRAMEWORK = "intune-baseline";
const PREFIX = "BL";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcRoot = path.join(root, "policies-versioning", "cyber-essentials");
const destRoot = path.join(root, "policies-versioning", FRAMEWORK);

/** [folder path under the framework, Nerdio "File content" name] */
const TYPES = [
	// Core Intune
	["compliance-policies", "Compliance Policy"],
	["built-in-device-compliance", "Built In Device Compliance Policy"],
	["conditional-access", "Conditional Access Policy"],
	["settings-catalog", "Configuration Policy"],
	["device-configuration-policies", "Device Configuration"],
	["group-configuration", "Group Configuration"],
	// Updates
	["update-rings", "Windows Update Rings Policy"],
	["windows-feature-update", "Windows Feature Update Policy"],
	["windows-quality-update", "Windows Quality Update Policy"],
	["windows-driver-update", "Windows Driver Update Policy"],
	["expedite", "Expedite Policy"],
	["defender-update-controls", "Defender Update Controls Policy"],
	// Enrollment
	["autopilot-deployment-profile", "Autopilot Deployment Profile"],
	["autopilot-device-preparation", "Autopilot Device Preparation Policy"],
	["enrollment-status-page", "Enrollment Status Page"],
	// App protection
	["app-protection/ios", "iOS Managed App Protections Policy"],
	["app-protection/android", "Android Managed App Protections Policy"],
	["app-protection/windows", "Windows Managed App Protections Policy"],
	// App configuration
	["app-configuration/ios", "Managed iOS App Configuration Policy"],
	["app-configuration/android", "Managed Android App Configuration Policy"],
	["app-configuration/managed-apps", "Managed Apps App Configuration Policy"],
	// Security baselines
	["security-baselines/security-baseline", "Security Baseline Policy"],
	["security-baselines/windows-10-and-later", "Security Baseline for Windows 10 and Later"],
	["security-baselines/edge", "Security Baseline for Microsoft Edge Policy"],
	["security-baselines/m365-apps", "Microsoft 365 Apps for Enterprise Security Baseline Policy"],
	["security-baselines/defender-for-endpoint", "Microsoft Defender for Endpoint Security Baseline"],
	["security-baselines/windows-365", "Windows 365 Security Baseline"],
	["security-baselines/windows-365-for-agents", "Windows 365 for Agents Security Baseline"],
	// Nerdio built-in baselines
	["built-in-baselines/policy-baselines", "Built-in Policy Baselines"],
	["built-in-baselines/cis-policy-baselines", "Built-in CIS Policy Baselines"],
	["built-in-baselines/cis-windows-10", "CIS Windows 10 Configuration Policies"],
	["built-in-baselines/cis-windows-11", "CIS Windows 11 Configuration Policies"],
	// Endpoint security
	["endpoint-security/account-protection", "Account Protection Policy"],
	["endpoint-security/account-protection-intent", "Account Protection Policy (Intent)"],
	["endpoint-security/app-and-browser-isolation", "App and Browser Isolation Policy"],
	["endpoint-security/app-control-for-business", "App Control for Business Policy"],
	["endpoint-security/application-control", "Application Control Policy"],
	["endpoint-security/asr-rules", "Attack Surface Reduction Rules Policy"],
	["endpoint-security/bitlocker", "BitLocker Policy"],
	["endpoint-security/defender-antivirus", "Microsoft Defender Antivirus Policy"],
	["endpoint-security/defender-antivirus-exclusions", "Microsoft Defender Antivirus Exclusions Policy"],
	["endpoint-security/device-control", "Device Control Policy"],
	["endpoint-security/edr", "Endpoint Detection and Response Policy"],
	["endpoint-security/exploit-protection", "Exploit Protection Policy"],
	["endpoint-security/filevault", "FileVault Policy"],
	["endpoint-security/local-admin-password-solution", "Local Admin Password Solution Policy"],
	["endpoint-security/local-user-group-membership", "Local User Group Membership Policy"],
	["endpoint-security/macos-filevault", "MacOS FileVault Policy"],
	["endpoint-security/macos-firewall", "MacOS Firewall Policy"],
	["endpoint-security/macos-firewall-intent", "MacOS Firewall Policy (Intent)"],
	["endpoint-security/web-protection", "Web Protection Policy"],
	["endpoint-security/windows-firewall", "Windows Firewall Policy"],
	["endpoint-security/windows-firewall-rules", "Windows Firewall Rules Policy"],
	["endpoint-security/windows-hyper-v-firewall", "Windows Hyper-V Firewall Policy"],
	["endpoint-security/windows-security-experience", "Windows Security Experience Policy"],
	// Defender for Office 365 / Exchange Online Protection
	["defender-office-365/anti-phishing", "Anti-Phishing Policy"],
	["defender-office-365/anti-spam-inbound", "Anti-Spam Inbound Policy"],
	["defender-office-365/hosted-connection-filter", "Hosted Connection Filter Policy"],
	["defender-office-365/hosted-outbound-spam-filter", "Hosted Outbound Spam Filter Policy"],
	["defender-office-365/malware-filter", "Malware Filter Policy"],
	["defender-office-365/quarantine", "Quarantine Policy"],
	["defender-office-365/safe-attachment", "Safe Attachment Policy"],
	["defender-office-365/safe-links", "Safe Links Policy"],
];

/** cyber-essentials source folder -> folder in the new framework */
const MOVES = {
	"compliance-policies": "compliance-policies",
	"conditional-access": "conditional-access",
	"settings-catalog": "settings-catalog",
	"update-rings": "update-rings",
	"endpoint-security/asr-rules": "endpoint-security/asr-rules",
	"endpoint-security/account-protection": "endpoint-security/local-admin-password-solution",
	"endpoint-security/bitlocker": "endpoint-security/bitlocker",
	"endpoint-security/windows-firewall": "endpoint-security/windows-firewall",
	"endpoint-security/firewall-rules": "endpoint-security/windows-firewall-rules",
};

const GUID = /[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi;

function readJson(file) {
	const buf = readFileSync(file);
	const utf16 =
		(buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe) ||
		(buf.length >= 2 && buf[1] === 0x00 && buf[0] !== 0x00);
	const raw = (utf16 ? buf.toString("utf16le") : buf.toString("utf8")).replace(/^\uFEFF/, "");
	return JSON.parse(raw);
}

function writeJson(file, data) {
	writeFileSync(file, `${JSON.stringify(data, null, 4)}\n`, "utf8");
}

/** Remove Cyber Essentials wording from free text. */
function scrub(text) {
	return text
		.replace(/\bCE-/g, `${PREFIX}-`)
		.replace(/^CE \d+: /, "")
		.replace(/\(implicit "[^"]*"\)/g, "")
		.replace(/\(CE requires ([^)]*)\)/g, "(baseline requires $1)")
		.replace(/\bCE \d+ ?\([^)]*\)\s*/g, "")
		.replace(/\bCE \d+\b:? ?/g, "")
		.replace(/\bCE\b/g, PREFIX)
		.replace(/\bCyber Essentials\b/gi, "baseline")
		.replace(/\bcyber-essentials\b/gi, FRAMEWORK);
}

function renameDisplay(name) {
	return scrub(name);
}

function transformMetadata(meta, typeTag) {
	const tags = new Set([FRAMEWORK, "baseline", typeTag]);
	for (const t of Array.isArray(meta.tags) ? meta.tags : []) {
		if (t === "cyber-essentials" || t === "ce") continue;
		if (t.includes("report-only-ca")) {
			tags.add("report-only-ca");
			continue;
		}
		if (t.includes("enforced-ca")) {
			tags.add("enforced-ca");
			continue;
		}
		tags.add(scrub(t));
	}
	meta.tags = [...tags];
	if (typeof meta.description === "string") meta.description = scrub(meta.description);
	return meta;
}

function transformPolicyJson(j, newName) {
	const newId = randomUUID();
	if (j.id) j.id = newId;
	if (j.displayName) j.displayName = newName;
	if (j.name) j.name = newName;
	for (const f of ["@odata.id", "@odata.editLink"]) {
		if (typeof j[f] === "string") j[f] = j[f].replace(GUID, newId);
	}
	if (Array.isArray(j.settings)) {
		for (const s of j.settings) {
			for (const f of ["@odata.id", "@odata.editLink"]) {
				if (typeof s[f] === "string") s[f] = s[f].replace(GUID, newId);
			}
		}
	}
	if (typeof j.description === "string") j.description = scrub(j.description);
	return j;
}

function typeTag(rel) {
	if (rel.startsWith("compliance")) return "compliance";
	if (rel.startsWith("conditional-access")) return "conditional-access";
	if (rel.startsWith("settings-catalog")) return "settings-catalog";
	if (rel.startsWith("update-rings")) return "update-rings";
	return path.basename(rel);
}

function copyPolicy(srcDir, destParent, rel) {
	const newName = renameDisplay(path.basename(srcDir));
	const destDir = path.join(destParent, newName);
	mkdirSync(destDir, { recursive: true });
	writeJson(
		path.join(destDir, "policy.metadata.json"),
		transformMetadata(readJson(path.join(srcDir, "policy.metadata.json")), typeTag(rel)),
	);
	for (const file of readdirSync(srcDir)) {
		if (file === "policy.metadata.json" || !file.endsWith(".json")) continue;
		const ver = /^(\d+\.\d+\.\d+)_/.exec(file)?.[1] ?? "1.0.0";
		writeJson(
			path.join(destDir, `${ver}_${newName}.json`),
			transformPolicyJson(readJson(path.join(srcDir, file)), newName),
		);
	}
	return newName;
}

if (existsSync(destRoot)) rmSync(destRoot, { recursive: true });

// 1. Folder for every type, so the tree is complete
for (const [folder] of TYPES) {
	const dir = path.join(destRoot, folder);
	mkdirSync(dir, { recursive: true });
	writeFileSync(path.join(dir, ".gitkeep"), "");
}

// 2. Copy the policies we have
let copied = 0;
for (const [from, to] of Object.entries(MOVES)) {
	const srcType = path.join(srcRoot, from);
	if (!existsSync(srcType)) {
		console.warn(`Missing source: ${from}`);
		continue;
	}
	const destType = path.join(destRoot, to);
	for (const name of readdirSync(srcType)) {
		const dir = path.join(srcType, name);
		if (!statSync(dir).isDirectory()) continue;
		if (!existsSync(path.join(dir, "policy.metadata.json"))) continue;
		console.log(`+ ${to}/${copyPolicy(dir, destType, from)}`);
		copied++;
	}
}

// 3. Remove .gitkeep where a folder now has policies
for (const [folder] of TYPES) {
	const dir = path.join(destRoot, folder);
	if (readdirSync(dir).some((n) => n !== ".gitkeep")) rmSync(path.join(dir, ".gitkeep"));
}

// 4. README with the Nerdio mapping table
const rows = TYPES.map(
	([folder, content]) => `| \`/policies-versioning/${FRAMEWORK}/${folder}\` | ${content} |`,
).join("\n");

writeFileSync(
	path.join(destRoot, "README.md"),
	`# ${FRAMEWORK}

A generic Intune baseline. Every policy type Nerdio Manager can sync from GitHub has its own folder, and the folders that contain policies are ready to map.

## Nerdio Manager mapping

Add **one row per path** in **Link And Manage Repository** (Branch \`main\`, File extensions \`.json\`, Include subfolders on). Map only the folders that contain policies. Do not map a parent folder such as \`endpoint-security\`, \`security-baselines\`, \`app-protection\`, \`app-configuration\`, \`built-in-baselines\` or \`defender-office-365\`, because each holds several policy types.

| Path | File content |
|---|---|
${rows}

## Adding a policy

\`\`\`
<type folder>/<Policy Display Name>/
  1.0.0_<Policy Display Name>.json
  policy.metadata.json
\`\`\`

Policy display names use the \`BL-\` prefix.
`,
	"utf8",
);

// Final pass: catch any stray "CE" tokens in values the field-level scrub did not reach.
(function finalPass(d) {
	for (const e of readdirSync(d, { withFileTypes: true })) {
		const f = path.join(d, e.name);
		if (e.isDirectory()) finalPass(f);
		else if (f.endsWith(".json")) {
			const t = readFileSync(f, "utf8");
			const u = t.replace(/\bCE\b(?=\s*[^\w\s]?\s*[A-Z])/g, PREFIX);
			if (u !== t) writeFileSync(f, u, "utf8");
		}
	}
})(destRoot);

console.log(`\nCopied ${copied} policies into ${path.relative(root, destRoot)}`);
