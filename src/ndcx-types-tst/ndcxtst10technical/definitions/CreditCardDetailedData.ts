import { AuthorisationSupplementaryData } from "./AuthorisationSupplementaryData";
import { ApprovalDetails } from "./ApprovalDetails";
import { LocalDateTime } from "./LocalDateTime";
import { AuthorisationInformation } from "./AuthorisationInformation";
import { BrowserData } from "./BrowserData";
import { TdsInformation } from "./TdsInformation";
import { CardSupplementaryData } from "./CardSupplementaryData";
import { TransactionStatus } from "./TransactionStatus";

/**
 * creditCardDetailedData
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface CreditCardDetailedData {
    /** authorisationSupplementaryData */
    authorisationSupplementaryData?: AuthorisationSupplementaryData;
    /** approvalDetails */
    approvalDetails?: ApprovalDetails;
    /** localDateTime[] */
    localDateTime?: Array<LocalDateTime>;
    /** authorisationInformation */
    authorisationInformation?: AuthorisationInformation;
    /** browserData */
    browserData?: BrowserData;
    /** tdsInformation */
    tdsInformation?: TdsInformation;
    /** cardSupplementaryData[] */
    cardSupplementaryData?: Array<CardSupplementaryData>;
    /** transactionStatus[] */
    transactionStatus?: Array<TransactionStatus>;
}
