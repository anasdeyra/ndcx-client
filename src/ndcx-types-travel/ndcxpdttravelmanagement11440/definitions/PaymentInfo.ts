import { OfferAssocations } from "./OfferAssocations";
import { PaymentMethod } from "./PaymentMethod";

/**
 * PaymentInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface PaymentInfo {
    /** xs:decimal */
    Amount?: number;
    /** ID_Type|xs:token */
    ContactInfoRefID?: string;
    /** OfferAssocations[] */
    OfferAssocations?: Array<OfferAssocations>;
    /** PaymentMethod */
    PaymentMethod?: PaymentMethod;
}
