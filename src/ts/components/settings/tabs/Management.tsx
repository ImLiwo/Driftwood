import { getMessage } from "src/ts/helpers/i18n/getMessage";
import { getDriftwoodSiteLink } from "src/ts/utils/links";
import DataManagement from "../other/DataManagement";
import I18nOverrides from "../other/I18nOverrides";
import LanguageSwitcher from "../other/LanguageSwitcher";

export default function ManagementTab() {
	return (
		<div className="management-sections-container">
			<div className="section support-links-section">
				<p>{getMessage("settings.management.support.message")}</p>
				<ul className="support-methods-list">
					<li>
						<a href={getDriftwoodSiteLink()} className="text-link">
							{getMessage("settings.management.support.links.website")}
						</a>
					</li>
					<li>
						<a href={getDriftwoodSiteLink("issues")} className="text-link">
							{getMessage("settings.management.support.links.issues")}
						</a>
					</li>
				</ul>
			</div>
			<div className="section driftwood-language-section">
				<div className="container-header">
					<h2>{getMessage("settings.management.languageSwitcher.title")}</h2>
				</div>
				<LanguageSwitcher />
			</div>
			<DataManagement />
			<I18nOverrides />
		</div>
	);
}
