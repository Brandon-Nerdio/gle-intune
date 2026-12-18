# intune-baseline

A generic Intune baseline. Every policy type Nerdio Manager can sync from GitHub has its own folder, and the folders that contain policies are ready to map.

## Nerdio Manager mapping

Add **one row per path** in **Link And Manage Repository** (Branch `main`, File extensions `.json`, Include subfolders on). Map only the folders that contain policies. Do not map a parent folder such as `endpoint-security`, `security-baselines`, `app-protection`, `app-configuration`, `built-in-baselines` or `defender-office-365`, because each holds several policy types.

| Path | File content |
|---|---|
| `/policies-versioning/intune-baseline/compliance-policies` | Compliance Policy |
| `/policies-versioning/intune-baseline/built-in-device-compliance` | Built In Device Compliance Policy |
| `/policies-versioning/intune-baseline/conditional-access` | Conditional Access Policy |
| `/policies-versioning/intune-baseline/settings-catalog` | Configuration Policy |
| `/policies-versioning/intune-baseline/device-configuration-policies` | Device Configuration |
| `/policies-versioning/intune-baseline/group-configuration` | Group Configuration |
| `/policies-versioning/intune-baseline/update-rings` | Windows Update Rings Policy |
| `/policies-versioning/intune-baseline/windows-feature-update` | Windows Feature Update Policy |
| `/policies-versioning/intune-baseline/windows-quality-update` | Windows Quality Update Policy |
| `/policies-versioning/intune-baseline/windows-driver-update` | Windows Driver Update Policy |
| `/policies-versioning/intune-baseline/expedite` | Expedite Policy |
| `/policies-versioning/intune-baseline/defender-update-controls` | Defender Update Controls Policy |
| `/policies-versioning/intune-baseline/autopilot-deployment-profile` | Autopilot Deployment Profile |
| `/policies-versioning/intune-baseline/autopilot-device-preparation` | Autopilot Device Preparation Policy |
| `/policies-versioning/intune-baseline/enrollment-status-page` | Enrollment Status Page |
| `/policies-versioning/intune-baseline/app-protection/ios` | iOS Managed App Protections Policy |
| `/policies-versioning/intune-baseline/app-protection/android` | Android Managed App Protections Policy |
| `/policies-versioning/intune-baseline/app-protection/windows` | Windows Managed App Protections Policy |
| `/policies-versioning/intune-baseline/app-configuration/ios` | Managed iOS App Configuration Policy |
| `/policies-versioning/intune-baseline/app-configuration/android` | Managed Android App Configuration Policy |
| `/policies-versioning/intune-baseline/app-configuration/managed-apps` | Managed Apps App Configuration Policy |
| `/policies-versioning/intune-baseline/security-baselines/security-baseline` | Security Baseline Policy |
| `/policies-versioning/intune-baseline/security-baselines/windows-10-and-later` | Security Baseline for Windows 10 and Later |
| `/policies-versioning/intune-baseline/security-baselines/edge` | Security Baseline for Microsoft Edge Policy |
| `/policies-versioning/intune-baseline/security-baselines/m365-apps` | Microsoft 365 Apps for Enterprise Security Baseline Policy |
| `/policies-versioning/intune-baseline/security-baselines/defender-for-endpoint` | Microsoft Defender for Endpoint Security Baseline |
| `/policies-versioning/intune-baseline/security-baselines/windows-365` | Windows 365 Security Baseline |
| `/policies-versioning/intune-baseline/security-baselines/windows-365-for-agents` | Windows 365 for Agents Security Baseline |
| `/policies-versioning/intune-baseline/built-in-baselines/policy-baselines` | Built-in Policy Baselines |
| `/policies-versioning/intune-baseline/built-in-baselines/cis-policy-baselines` | Built-in CIS Policy Baselines |
| `/policies-versioning/intune-baseline/built-in-baselines/cis-windows-10` | CIS Windows 10 Configuration Policies |
| `/policies-versioning/intune-baseline/built-in-baselines/cis-windows-11` | CIS Windows 11 Configuration Policies |
| `/policies-versioning/intune-baseline/endpoint-security/account-protection` | Account Protection Policy |
| `/policies-versioning/intune-baseline/endpoint-security/account-protection-intent` | Account Protection Policy (Intent) |
| `/policies-versioning/intune-baseline/endpoint-security/app-and-browser-isolation` | App and Browser Isolation Policy |
| `/policies-versioning/intune-baseline/endpoint-security/app-control-for-business` | App Control for Business Policy |
| `/policies-versioning/intune-baseline/endpoint-security/application-control` | Application Control Policy |
| `/policies-versioning/intune-baseline/endpoint-security/asr-rules` | Attack Surface Reduction Rules Policy |
| `/policies-versioning/intune-baseline/endpoint-security/bitlocker` | BitLocker Policy |
| `/policies-versioning/intune-baseline/endpoint-security/defender-antivirus` | Microsoft Defender Antivirus Policy |
| `/policies-versioning/intune-baseline/endpoint-security/defender-antivirus-exclusions` | Microsoft Defender Antivirus Exclusions Policy |
| `/policies-versioning/intune-baseline/endpoint-security/device-control` | Device Control Policy |
| `/policies-versioning/intune-baseline/endpoint-security/edr` | Endpoint Detection and Response Policy |
| `/policies-versioning/intune-baseline/endpoint-security/exploit-protection` | Exploit Protection Policy |
| `/policies-versioning/intune-baseline/endpoint-security/filevault` | FileVault Policy |
| `/policies-versioning/intune-baseline/endpoint-security/local-admin-password-solution` | Local Admin Password Solution Policy |
| `/policies-versioning/intune-baseline/endpoint-security/local-user-group-membership` | Local User Group Membership Policy |
| `/policies-versioning/intune-baseline/endpoint-security/macos-filevault` | MacOS FileVault Policy |
| `/policies-versioning/intune-baseline/endpoint-security/macos-firewall` | MacOS Firewall Policy |
| `/policies-versioning/intune-baseline/endpoint-security/macos-firewall-intent` | MacOS Firewall Policy (Intent) |
| `/policies-versioning/intune-baseline/endpoint-security/web-protection` | Web Protection Policy |
| `/policies-versioning/intune-baseline/endpoint-security/windows-firewall` | Windows Firewall Policy |
| `/policies-versioning/intune-baseline/endpoint-security/windows-firewall-rules` | Windows Firewall Rules Policy |
| `/policies-versioning/intune-baseline/endpoint-security/windows-hyper-v-firewall` | Windows Hyper-V Firewall Policy |
| `/policies-versioning/intune-baseline/endpoint-security/windows-security-experience` | Windows Security Experience Policy |
| `/policies-versioning/intune-baseline/defender-office-365/anti-phishing` | Anti-Phishing Policy |
| `/policies-versioning/intune-baseline/defender-office-365/anti-spam-inbound` | Anti-Spam Inbound Policy |
| `/policies-versioning/intune-baseline/defender-office-365/hosted-connection-filter` | Hosted Connection Filter Policy |
| `/policies-versioning/intune-baseline/defender-office-365/hosted-outbound-spam-filter` | Hosted Outbound Spam Filter Policy |
| `/policies-versioning/intune-baseline/defender-office-365/malware-filter` | Malware Filter Policy |
| `/policies-versioning/intune-baseline/defender-office-365/quarantine` | Quarantine Policy |
| `/policies-versioning/intune-baseline/defender-office-365/safe-attachment` | Safe Attachment Policy |
| `/policies-versioning/intune-baseline/defender-office-365/safe-links` | Safe Links Policy |

## Adding a policy

```
<type folder>/<Policy Display Name>/
  1.0.0_<Policy Display Name>.json
  policy.metadata.json
```

Policy display names use the `BL-` prefix.
