import { ContactInfo9 } from "./ContactInfo9";

/**
 * PassengerGroupFilterCriteria
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderRetrieveRQ_v1`
 */
export interface PassengerGroupFilterCriteria {
    /** ID_Type|xs:token */
    GroupID?: string;
    /** ProperNameType|xs:token|minLength,maxLength */
    Name?: string;
    /** QtyType|xs:decimal */
    IntendedPaxQty?: number;
    /** ContactInfo[] */
    ContactInfo?: Array<ContactInfo9>;
}
