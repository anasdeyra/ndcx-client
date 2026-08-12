
/**
 * conversationClt
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/VLSSOQ_04_1_1A`
 */
export interface ConversationClt {
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    senderIdentification?: string;
    /** AlphaNumericString_Length1To35|xs:string|minLength,maxLength */
    recipientIdentification?: string;
    /** AlphaNumericString_Length1To14|xs:string|minLength,maxLength */
    senderInterchangeControlReference?: string;
    /** AlphaNumericString_Length1To14|xs:string|minLength,maxLength */
    recipientInterchangeControlReference?: string;
}
