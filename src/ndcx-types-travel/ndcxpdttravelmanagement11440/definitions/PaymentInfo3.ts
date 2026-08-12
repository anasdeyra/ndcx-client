import { ContactInfo5 } from "./ContactInfo5";
import { PaymentMethod3 } from "./PaymentMethod3";
import { OfferAssociation1 } from "./OfferAssociation1";

/**
 * PaymentInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderCreateRQ_v1`
 */
export interface PaymentInfo3 {
    /** ID_Type|xs:token */
    PaymentInfoID?: string;
    /** xs:decimal */
    Amount?: number;
    /** PaymentMethodCodeType|PaymentMethodCodeContentType */
    TypeCode?: string;
    /** PayerContactInfo */
    PayerContactInfo?: ContactInfo5;
    /** PaymentMethod */
    PaymentMethod?: PaymentMethod3;
    /** OfferAssociation[] */
    OfferAssociation?: Array<OfferAssociation1>;
}
