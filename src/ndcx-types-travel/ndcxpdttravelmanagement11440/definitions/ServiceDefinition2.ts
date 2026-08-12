import { BilateralProcessTimeLimit3 } from "./BilateralProcessTimeLimit3";
import { Desc7 } from "./Desc7";
import { ServiceDefinitionAssociation2 } from "./ServiceDefinitionAssociation2";
import { BookingInstructions2 } from "./BookingInstructions2";
import { Detail14 } from "./Detail14";

/**
 * ServiceDefinition
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_SeatAvailabilityRS_v1`
 */
export interface ServiceDefinition2 {
    /** ID_Type|xs:token */
    ServiceDefinitionID?: string;
    /** AirlineDesigCodeType|xs:string */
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
    BilateralProcessTimeLimit?: Array<BilateralProcessTimeLimit3>;
    /** AirlineDesigCodeType|xs:string */
    ValidatingCarrierCode?: string;
    /** Description[] */
    Description?: Array<Desc7>;
    /** ServiceDefinitionAssociation */
    ServiceDefinitionAssociation?: ServiceDefinitionAssociation2;
    /** BookingInstructions */
    BookingInstructions?: BookingInstructions2;
    /** Detail */
    Detail?: Detail14;
}
