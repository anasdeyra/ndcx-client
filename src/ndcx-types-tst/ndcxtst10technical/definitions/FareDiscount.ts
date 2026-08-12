import { Discount } from "./Discount";
import { NumberDetail } from "./NumberDetail";
import { RpInformation } from "./RpInformation";
import { Customer } from "./Customer";
import { ResidentDisc } from "./ResidentDisc";
import { AttributeDetails11 } from "./AttributeDetails11";

/**
 * fareDiscount
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/PNRADD_22_1_1A`
 */
export interface FareDiscount {
    /** AlphaNumericString_Length1To3|xs:string|minLength,maxLength */
    passengerType?: string;
    /** discount[] */
    discount?: Array<Discount>;
    /** AlphaNumericString_Length6To6|xs:string|minLength,maxLength */
    birthDate?: string;
    /** numberDetail */
    numberDetail?: NumberDetail;
    /** rpInformation */
    rpInformation?: RpInformation;
    /** customer */
    customer?: Customer;
    /** residentDisc */
    residentDisc?: ResidentDisc;
    /** attributeDetails[] */
    attributeDetails?: Array<AttributeDetails11>;
}
