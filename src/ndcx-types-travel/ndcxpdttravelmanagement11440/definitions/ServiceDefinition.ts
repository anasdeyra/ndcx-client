import { BilateralProcessTimeLimit } from "./BilateralProcessTimeLimit";
import { Desc } from "./Desc";
import { ServiceDefinitionAssociation } from "./ServiceDefinitionAssociation";
import { BookingInstructions } from "./BookingInstructions";
import { Detail2 } from "./Detail2";

/**
 * ServiceDefinition
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ServiceDefinition {
    /** ID_Type|xsd:token */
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
    /** DateTimeType|xsd:dateTime */
    DepositTimeLimitDateTime?: Date;
    /** DateTimeType|xsd:dateTime */
    NamingTimeLimitDateTime?: Date;
    /** DateTimeType|xsd:dateTime */
    PaymentTimeLimitDateTime?: Date;
    /** DateTimeType|xsd:dateTime */
    PriceGuaranteeTimeLimitDateTime?: Date;
    /** DateTimeType|xsd:dateTime */
    TicketingTimeLimitDateTime?: Date;
    /** BilateralProcessTimeLimit[] */
    BilateralProcessTimeLimit?: Array<BilateralProcessTimeLimit>;
    /** AirlineDesigCodeType|AirlineDesigCodeContentType */
    ValidatingCarrierCode?: string;
    /** Description[] */
    Description?: Array<Desc>;
    /** ServiceDefinitionAssociation */
    ServiceDefinitionAssociation?: ServiceDefinitionAssociation;
    /** BookingInstructions */
    BookingInstructions?: BookingInstructions;
    /** Detail */
    Detail?: Detail2;
}
