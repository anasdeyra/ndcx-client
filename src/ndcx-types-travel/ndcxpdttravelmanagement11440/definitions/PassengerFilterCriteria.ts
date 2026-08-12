import { ContactInfo9 } from "./ContactInfo9";
import { Foid2 } from "./Foid2";
import { IdentityDoc4 } from "./IdentityDoc4";
import { Individual9 } from "./Individual9";
import { LoyaltyProgramAccount8 } from "./LoyaltyProgramAccount8";

/**
 * PassengerFilterCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface PassengerFilterCriteria {
    /** ID_Type|xs:token */
    PaxID?: string;
    /** TextType|xs:string */
    ProfileID_Text?: string;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo9>;
    /** FOID */
    FOID?: Foid2;
    /** IdentityDoc[] */
    IdentityDoc?: Array<IdentityDoc4>;
    /** Individual */
    Individual?: Individual9;
    /** LoyaltyProgramAccount[] */
    LoyaltyProgramAccount?: Array<LoyaltyProgramAccount8>;
}
