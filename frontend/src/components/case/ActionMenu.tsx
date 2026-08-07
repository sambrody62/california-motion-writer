import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ScaleIcon,
  AdjustmentsHorizontalIcon,
  InboxArrowDownIcon,
  ShieldExclamationIcon,
  DocumentTextIcon,
  ArrowRightIcon,
  ArrowTopRightOnSquareIcon,
} from '@heroicons/react/24/outline';

interface SituationAction {
  label: string;
  route: string;
}

interface SourceLink {
  url: string;
}

interface SituationCard {
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
  actions: SituationAction[];
  sources: SourceLink[];
}

// Copy discipline (UPL Wall 2): document-preparation phrasing only. Every
// description states published form information — never a per-user conclusion.
// The user picks the situation; the software never selects the form for them.
const SITUATIONS: SituationCard[] = [
  {
    icon: ScaleIcon,
    title: "Someone isn't following a court order",
    description:
      'Two different forms cover this. An Order to Show Cause for Contempt (FL-410) requests ' +
      'court action when someone violates existing orders. A Request for Order (FL-300) asks ' +
      'the court to change an order going forward. You choose what to ask the court for — we ' +
      'help you prepare the forms.',
    actions: [
      { label: 'Prepare enforcement forms', route: '/violation/intake' },
      { label: 'Prepare a change request (FL-300)', route: '/form/guided/FL-300' },
    ],
    sources: [{ url: 'https://selfhelp.courts.ca.gov/child-custody' }],
  },
  {
    icon: AdjustmentsHorizontalIcon,
    title: 'I want to change custody, visitation, or support',
    description:
      'A Request for Order (FL-300) is how people file a new request with the court for ' +
      'custody, visitation, support, or other orders.',
    actions: [{ label: 'Prepare a Request for Order (FL-300)', route: '/form/guided/FL-300' }],
    sources: [
      { url: 'https://selfhelp.courts.ca.gov/child-custody' },
      { url: 'https://selfhelp.courts.ca.gov/child-support' },
    ],
  },
  {
    icon: InboxArrowDownIcon,
    title: 'I was served papers and need to respond',
    description:
      'A Response to Request for Order (FL-320) is how you respond to an FL-300 filed by the ' +
      'other party, using the papers you received.',
    actions: [{ label: 'Prepare a Response (FL-320)', route: '/motion/guided/FL-320' }],
    sources: [{ url: 'https://selfhelp.courts.ca.gov/court-basics' }],
  },
  {
    icon: ShieldExclamationIcon,
    title: 'I need protection right now',
    description:
      'If you are in immediate danger, call 911. For protection from abuse or harassment, the ' +
      'California courts publish emergency options, including domestic violence restraining ' +
      'orders.',
    actions: [{ label: 'See emergency options', route: '/emergency' }],
    sources: [{ url: 'https://selfhelp.courts.ca.gov/DV-restraining-order' }],
  },
  {
    icon: DocumentTextIcon,
    title: 'I need to prove I served papers',
    description:
      "A Proof of Service by Mail (FL-335) is the court's record that documents were properly " +
      'served by mail.',
    actions: [{ label: 'Prepare a Proof of Service (FL-335)', route: '/form/guided/FL-335' }],
    sources: [{ url: 'https://selfhelp.courts.ca.gov/court-basics' }],
  },
];

export const ActionMenu: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-3">Choose what you need to do</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pick the situation that matches what you want to ask the court. The descriptions
            below come from published California court information — you make all the decisions,
            and we help you prepare the forms.
          </p>
        </div>

        <div className="space-y-6">
          {SITUATIONS.map((situation) => (
            <div
              key={situation.title}
              className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm"
            >
              <div className="flex items-start space-x-3">
                <situation.icon className="h-6 w-6 text-primary-500 flex-shrink-0 mt-0.5" />
                <div className="flex-1">
                  <h2 className="text-lg font-semibold text-gray-900">{situation.title}</h2>
                  <p className="text-sm text-gray-600 mt-2">{situation.description}</p>
                  <div className="mt-2 space-x-3">
                    {situation.sources.map((source) => (
                      <a
                        key={source.url}
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-xs text-gray-500 underline hover:text-gray-700"
                      >
                        Source: California Courts Self-Help
                        <ArrowTopRightOnSquareIcon className="h-3 w-3 ml-1" />
                      </a>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-3">
                    {situation.actions.map((action) => (
                      <button
                        key={action.route + action.label}
                        onClick={() => navigate(action.route)}
                        className="inline-flex items-center px-4 py-2 border border-primary-300 shadow-sm text-sm font-medium rounded-md text-primary-700 bg-white hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                      >
                        {action.label}
                        <ArrowRightIcon className="h-4 w-4 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Not sure which situation fits? The California courts&apos; free{' '}
            <a
              href="https://selfhelp.courts.ca.gov"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-700"
            >
              Self-Help Center
            </a>{' '}
            and your county&apos;s family law facilitator are free services that can help.
          </p>
        </div>
      </div>
    </div>
  );
};
