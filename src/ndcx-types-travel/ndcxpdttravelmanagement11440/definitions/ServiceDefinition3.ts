import { BilateralProcessTimeLimit4 } from "./BilateralProcessTimeLimit4";
import { Desc9 } from "./Desc9";
import { ServiceDefinitionAssociation3 } from "./ServiceDefinitionAssociation3";
import { BookingInstructions3 } from "./BookingInstructions3";
import { Detail21 } from "./Detail21";

/**
 * ServiceDefinition
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_ServiceListRS_v1`
 */
export interface ServiceDefinition3 {
    /** ID_Type|xs:token */
    ServiceDefinitionID?: string;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    OwnerCode?: string;
    /** NameType|xs:token */
    Name?: string;
    /** CodeType|xs:token */
    ServiceCode?: string;
    /** ReasonForIssuanceCodeType|ReasonForIssuanceCodeContentType */
    ReasonForIssuanceCode?: string;
    /** ReasonForIssuanceSubCodeType|ReasonForIssuanceSubCodeContentType */
    ReasonForIssuanceSubCode?: string;
    /** xs:dateTime */
    DepositTimeLimitDateTime?: Date;
    /** xs:dateTime */
    NamingTimeLimitDateTime?: Date;
    /** xs:dateTime */
    PaymentTimeLimitDateTime?: Date;
    /** xs:dateTime */
    PriceGuaranteeTimeLimitDateTime?: Date;
    /** xs:dateTime */
    TicketingTimeLimitDateTime?: Date;
    /** BilateralProcessTimeLimit[] */
    BilateralProcessTimeLimit?: Array<BilateralProcessTimeLimit4>;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    ValidatingCarrierCode?: string;
    /** Description[] */
    Description?: Array<Desc9>;
    /** ServiceDefinitionAssociation */
    ServiceDefinitionAssociation?: ServiceDefinitionAssociation3;
    /** BookingInstructions */
    BookingInstructions?: BookingInstructions3;
    /** Detail */
    Detail?: Detail21;
}
