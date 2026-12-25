export const AI_INPUT_LIMIT = 500;

type AdvisorFieldName = 'budget' | 'fuel' | 'use' | 'goal';

type AdvisorField = {
    name: AdvisorFieldName;
    label: string;
    placeholder: string;
    requiredMessage: string;
    multiline?: boolean;
};

type AdvisorToolConfig = {
    title: string;
    description: string;
    formTitle: string;
    submitLabel: string;
    resultTitle: string;
    guidance: string[];
    fields: AdvisorField[];
};

const budget: AdvisorField = {
    name: 'budget',
    label: 'Budget',
    placeholder: '€2,000',
    requiredMessage: 'Budget is required',
};
const goal: AdvisorField = {
    name: 'goal',
    label: 'Build goal',
    placeholder: 'Better braking and handling for spirited drives, with daily comfort.',
    requiredMessage: 'Goal is required',
    multiline: true,
};

export const advisorTools = {
    'recommend-car': {
        title: 'Find your next hot hatch',
        description: 'Get a recommendation based on how you drive and what you can spend.',
        formTitle: 'What are you looking for?',
        submitLabel: 'Recommend a car',
        resultTitle: 'Your suggested hot hatch',
        guidance: ['Include your currency and the market you are shopping in.', 'Mention requirements such as a manual gearbox, rear seats or a reliable daily commute.'],
        fields: [
            {...budget, placeholder: '€15,000'},
            {name: 'fuel', label: 'Preferred fuel', placeholder: 'Petrol, diesel, hybrid…', requiredMessage: 'Fuel type is required'},
            {name: 'use', label: 'Driving needs', placeholder: 'Daily commuting and weekend drives. Easy to maintain.', requiredMessage: 'Use case is required', multiline: true},
        ],
    },
    'build-plan': {
        title: 'Build planner',
        description: 'Plan the order of upgrades for this vehicle.',
        formTitle: 'Define your build',
        submitLabel: 'Generate build plan',
        resultTitle: 'Your build roadmap',
        guidance: ['Set a total budget, including labour if relevant.', 'Describe your target and any constraints around comfort, reliability or road use.'],
        fields: [budget, goal],
    },
    'next-upgrade': {
        title: 'Next upgrade',
        description: 'Find the next upgrade to prioritize on this vehicle.',
        formTitle: 'Choose your next priority',
        submitLabel: 'Suggest next upgrade',
        resultTitle: 'Your recommended next upgrade',
        guidance: ['Use the budget for this upgrade.', 'Describe the issue you want to solve and how you use the car.'],
        fields: [{...budget, placeholder: '€1,000'}, goal],
    },
    'build-review': {
        title: 'Build review',
        description: 'Review the current setup against a goal for this vehicle.',
        formTitle: 'Set the review goal',
        submitLabel: 'Review build',
        resultTitle: 'Your build review',
        guidance: ['Keep the installed modifications and vehicle specifications up to date.', 'Mention where you want the build to feel different.'],
        fields: [goal],
    },
    'cost-analysis': {
        title: 'Cost analysis',
        description: 'Review recorded costs and weigh the value of future upgrades.',
        formTitle: 'Set your budget and priorities',
        submitLabel: 'Analyze costs',
        resultTitle: 'Your cost analysis',
        guidance: ['Include the currency and whether the budget covers parts and labour.', 'Record known modification costs in the garage so the advisor can use them.'],
        fields: [{...budget, placeholder: '€3,000'}, goal],
    },
} satisfies Record<string, AdvisorToolConfig>;

export type AdvisorTool = keyof typeof advisorTools;
export type VehicleAdvisorTool = Exclude<AdvisorTool, 'recommend-car'>;
export type AdvisorInputs = Record<AdvisorFieldName, string>;
