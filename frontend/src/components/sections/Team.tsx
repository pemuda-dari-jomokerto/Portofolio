import { useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';

import { teamMembers, type TeamMember } from '../../data/team';
import './css/Team.css';

function Team() {
  const [selectedMember, setSelectedMember] =
    useState<TeamMember | null>(null);

  const openBio = (member: TeamMember) => {
    setSelectedMember(member);
  };

  const closeBio = () => {
    setSelectedMember(null);
  };

  return (
    <section className="team-section" id="team">
      <div className="team-container">
        <div className="team-heading">
          <div className="team-eyebrow">
            <span className="team-eyebrow-line" />
            <span>THE PEOPLE BEHIND THE WORK</span>
          </div>

          <div className="team-heading-content">
            <div className="team-heading-main">
              <h2>
                Meet Our <span>Team.</span>
              </h2>

              <p>
                Behind every great project is a team of people
                bringing ideas, creativity, and dedication to life.
              </p>
            </div>

            <div className="team-heading-count">
              <span>{String(teamMembers.length).padStart(2, '0')}</span>
              <small>TEAM MEMBERS</small>
            </div>
          </div>
        </div>

        {!selectedMember ? (
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <button
                className="team-card"
                key={member.id}
                type="button"
                onClick={() => openBio(member)}
                aria-label={`View ${member.realName}'s profile`}
              >
                <div className="team-card-image">
                  {member.penguinImage ? (
                    <>
                      <img
                        src={member.penguinBeforeImage ?? member.penguinImage}
                        alt={`${member.character} penguin`}
                        className="team-penguin-image team-penguin-image-before"
                      />
                      <img
                        src={member.penguinImage}
                        alt=""
                        aria-hidden="true"
                        className="team-penguin-image team-penguin-image-hover"
                      />
                    </>
                  ) : (
                    <div className="team-image-placeholder team-penguin-placeholder">
                      <span>🐧</span>
                      <small>{member.character}</small>
                    </div>
                  )}

                  <div className="team-person-avatar">
                    {member.personImage ? (
                      <img
                        src={member.personImage}
                        alt={member.realName}
                      />
                    ) : (
                      <span>
                        {member.realName
                          .split(' ')
                          .map((part) => part[0])
                          .join('')
                          .slice(0, 2)
                          .toUpperCase()}
                      </span>
                    )}
                  </div>

                  <span className="team-card-number">
                    {String(member.id).padStart(2, '0')}
                  </span>

                  <span className="team-card-open">
                    <ArrowUpRight size={20} />
                  </span>
                </div>

                <div className="team-card-info">
                  <div>
                    <span className="team-card-role">
                      {member.role}
                    </span>

                    <h3>{member.character}</h3>

                    <p>{member.realName}</p>
                  </div>

                  <span className="team-card-index">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="team-bio">
            <button
              type="button"
              className="team-bio-close"
              onClick={closeBio}
            >
              <ArrowLeft size={17} />
              <span>Back To Team</span>
            </button>

            <div className="team-bio-images">
              <div className="team-bio-penguin">
                {selectedMember.penguinImage ? (
                  <img
                    src={selectedMember.penguinImage}
                    alt={`${selectedMember.character} penguin`}
                  />
                ) : (
                  <div className="team-image-placeholder">
                    <span>🐧</span>
                    <small>{selectedMember.character}</small>
                  </div>
                )}

                <span className="team-bio-image-label">
                  THE CHARACTER
                </span>
              </div>

              <div className="team-bio-person">
                {selectedMember.personImage ? (
                  <img
                    src={selectedMember.personImage}
                    alt={selectedMember.realName}
                  />
                ) : (
                  <div className="team-image-placeholder team-person-placeholder">
                    <span>
                      {selectedMember.realName
                        .split(' ')
                        .map((part) => part[0])
                        .join('')
                        .slice(0, 2)
                        .toUpperCase()}
                    </span>
                  </div>
                )}

                <span className="team-bio-image-label">
                  Real Face
                </span>
              </div>
            </div>

            <div className="team-bio-content">
              <span className="team-bio-eyebrow">
                TEAM MEMBER{' '}
                {String(selectedMember.id).padStart(2, '0')}
              </span>

              <h3>{selectedMember.character}</h3>

              <p className="team-bio-realname">
                {selectedMember.realName}
              </p>

              <span className="team-bio-role">
                {selectedMember.role}
              </span>

              <p className="team-bio-description">
                {selectedMember.bio}
              </p>

              <div className="team-bio-personality">
                <span>PERSONALITY</span>
                <strong>{selectedMember.personality}</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Team;
