import { PriceTicketDetails } from "./PriceTicketDetails";

/**
 * issueIdentifier
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface IssueIdentifier {
    /** priceTicketDetails */
    priceTicketDetails?: PriceTicketDetails;
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    priceTariffType?: string;
}
