import { ElementCounter } from "./ElementCounter";
import { BookingMethod } from "./BookingMethod";
import { ReasonForIssuanceCode1 } from "./ReasonForIssuanceCode1";
import { ServiceIdentifier } from "./ServiceIdentifier";
import { TableValues } from "./TableValues";
import { ElementReference } from "./ElementReference";

/**
 * ssrPackageInformation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface SsrPackageInformation {
    /** elementCounter */
    elementCounter?: ElementCounter;
    /** bookingMethod */
    bookingMethod?: BookingMethod;
    /** pricingInformation */
    pricingInformation?: ReasonForIssuanceCode1;
    /** serviceIdentifier */
    serviceIdentifier?: ServiceIdentifier;
    /** tableValues[] */
    tableValues?: Array<TableValues>;
    /** elementReference */
    elementReference?: ElementReference;
}
