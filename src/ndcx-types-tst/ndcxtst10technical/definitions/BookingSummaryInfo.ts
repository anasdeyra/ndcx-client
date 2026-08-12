import { DateTimeInformation } from "./DateTimeInformation";
import { LocationInformation } from "./LocationInformation";
import { CompanyInformation } from "./CompanyInformation";
import { ProductDetails5 } from "./ProductDetails5";

/**
 * bookingSummaryInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRACC_21_1_1A`
 */
export interface BookingSummaryInfo {
    /** dateTimeInformation */
    dateTimeInformation?: DateTimeInformation;
    /** locationInformation[] */
    locationInformation?: Array<LocationInformation>;
    /** companyInformation */
    companyInformation?: CompanyInformation;
    /** productDetails */
    productDetails?: ProductDetails5;
}
