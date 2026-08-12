import { FareCategories } from "./FareCategories";
import { FareDetails4 } from "./FareDetails4";
import { AdditionalFareDetails } from "./AdditionalFareDetails";
import { DiscountDetails } from "./DiscountDetails";

/**
 * ticketInfos
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface TicketInfos {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    movementType?: string;
    /** fareCategories */
    fareCategories?: FareCategories;
    /** fareDetails */
    fareDetails?: FareDetails4;
    /** additionalFareDetails */
    additionalFareDetails?: AdditionalFareDetails;
    /** discountDetails[] */
    discountDetails?: Array<DiscountDetails>;
}
