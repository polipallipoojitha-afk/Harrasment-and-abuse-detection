// Harassment detection algorithms and logic

// Dictionary of harassment-related keywords and phrases
const harassmentKeywords = {
    severe: [
        'kill you', 'hurt you', 'rape', 'assault', 'beat you', 'burn you',
        'suicide', 'cut you', 'stab you', 'shoot you', 'die', 'death'
    ],
    sexual: [
        'sexy', 'hot', 'body', 'boobs', 'ass', 'nipples', 'fuck', 'dick', 'pussy',
        'horny', 'naked', 'undress', 'sleep with', 'bed', 'sleep together'
    ],
    discriminatory: [
        'retard', 'idiot', 'moron', 'stupid', 'ugly', 'fat', 'slut', 'whore',
        'bitch', 'fag', 'faggot', 'nigger', 'chink', 'spic', 'racial slur'
    ],
    threatening: [
        'fight', 'hit you', 'punch', 'slap', 'kick', 'destroy', 'ruin you',
        'expose', 'blackmail', 'revenge', 'payback', 'get you', 'make you pay'
    ],
    controlling: [
        'where are you', 'who are you with', 'don\'t talk to', 'can\'t go',
        'must ask', 'need permission', 'my property', 'belong to me'
    ]
};

// Advanced detection algorithms
class HarassmentDetector {
    constructor() {
        this.patterns = harassmentKeywords;
        this.contextWindow = 3; // Number of messages to consider for context
    }
    
    // Analyze a single message
    analyzeMessage(message, context = []) {
        const results = {
            isHarassment: false,
            type: null,
            severity: 0,
            keywords: [],
            confidence: 0
        };
        
        const text = message.toLowerCase();
        
        // Check for each harassment type
        for (const [type, keywords] of Object.entries(this.patterns)) {
            const foundKeywords = keywords.filter(keyword => text.includes(keyword));
            
            if (foundKeywords.length > 0) {
                results.isHarassment = true;
                results.type = type;
                results.keywords = foundKeywords;
                results.severity = this.calculateSeverity(type, foundKeywords.length, text);
                results.confidence = this.calculateConfidence(type, foundKeywords.length, context);
                break;
            }
        }
        
        // Check for patterns across multiple messages (contextual analysis)
        if (context.length > 0 && !results.isHarassment) {
            const contextualResult = this.analyzeContext(text, context);
            if (contextualResult.isHarassment) {
                return contextualResult;
            }
        }
        
        return results;
    }
    
    // Analyze message in context of previous messages
    analyzeContext(message, previousMessages) {
        const text = message.toLowerCase();
        const results = {
            isHarassment: false,
            type: 'contextual',
            severity: 0,
            keywords: [],
            confidence: 0
        };
        
        // Check for repeated messages (harassment through repetition)
        const messageRepeatCount = previousMessages.filter(
            msg => msg.toLowerCase() === text
        ).length;
        
        if (messageRepeatCount >= 2) {
            results.isHarassment = true;
            results.severity = 0.6;
            results.confidence = 0.7;
            results.keywords = ['repeated message'];
        }
        
        // Check for escalation patterns
        const hasPreviousThreats = previousMessages.some(msg => {
            const analysis = this.analyzeMessage(msg);
            return analysis.isHarassment && analysis.severity >= 0.5;
        });
        
        if (hasPreviousThreats && this.containsEscalationWords(text)) {
            results.isHarassment = true;
            results.severity = 0.8;
            results.confidence = 0.8;
            results.keywords = ['escalation'];
        }
        
        return results;
    }
    
    // Check for words that indicate escalation
    containsEscalationWords(text) {
        const escalationWords = [
            'enough', 'final warning', 'last chance', 'now', 'serious',
            'not joking', 'for real', 'this time'
        ];
        
        return escalationWords.some(word => text.includes(word));
    }
    
    // Calculate severity score (0-1)
    calculateSeverity(type, keywordCount, text) {
        let baseSeverity = 0;
        
        switch (type) {
            case 'severe':
                baseSeverity = 0.9;
                break;
            case 'sexual':
                baseSeverity = 0.7;
                break;
            case 'discriminatory':
                baseSeverity = 0.6;
                break;
            case 'threatening':
                baseSeverity = 0.8;
                break;
            case 'controlling':
                baseSeverity = 0.5;
                break;
            default:
                baseSeverity = 0.5;
        }
        
        // Increase severity based on keyword count
        const countMultiplier = Math.min(1, keywordCount * 0.2);
        
        // Increase severity if message contains exclamation marks (intensity indicator)
        const intensity = (text.match(/!/g) || []).length;
        const intensityMultiplier = Math.min(1, intensity * 0.1);
        
        return Math.min(1, baseSeverity + countMultiplier + intensityMultiplier);
    }
    
    // Calculate confidence score (0-1)
    calculateConfidence(type, keywordCount, context) {
        let baseConfidence = 0.7;
        
        // Higher confidence for more specific keywords
        if (keywordCount > 1) {
            baseConfidence += 0.2;
        }
        
        // Higher confidence if context supports the finding
        if (context.length > 0) {
            baseConfidence += 0.1;
        }
        
        return Math.min(1, baseConfidence);
    }
    
    // Analyze a conversation (array of messages)
    analyzeConversation(messages) {
        const results = [];
        let context = [];
        
        for (let i = 0; i < messages.length; i++) {
            const message = messages[i];
            const analysis = this.analyzeMessage(message, context);
            
            results.push({
                message,
                ...analysis
            });
            
            // Update context window
            context.push(message);
            if (context.length > this.contextWindow) {
                context.shift();
            }
        }
        
        return results;
    }
    
    // Generate a report from conversation analysis
    generateReport(analysisResults) {
        const harassmentCount = analysisResults.filter(r => r.isHarassment).length;
        const severeCount = analysisResults.filter(r => r.severity >= 0.8).length;
        
        const types = {};
        analysisResults.forEach(result => {
            if (result.isHarassment) {
                types[result.type] = (types[result.type] || 0) + 1;
            }
        });
        
        return {
            totalMessages: analysisResults.length,
            harassmentCount,
            severeCount,
            harassmentPercentage: (harassmentCount / analysisResults.length) * 100,
            typeBreakdown: types,
            mostSevereInstance: analysisResults.reduce((max, result) => 
                result.severity > max.severity ? result : max, {severity: 0}),
            timeline: analysisResults.filter(r => r.isHarassment)
        };
    }
}

// Export for use in other modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { HarassmentDetector, harassmentKeywords };
}