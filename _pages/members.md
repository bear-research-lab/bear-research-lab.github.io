---
layout: page
title: Members
title-ko: 구성원
permalink: /members/
---

{% for block in site.data.members %}
### {% if block.group_ko %}<span class="lang-en">{{ block.group }}</span><span class="lang-ko">{{ block.group_ko }}</span>{% else %}{{ block.group }}{% endif %}

{% assign group_name = block.group | default: "" | strip | downcase %}

{% case group_name %}

{% when "graduate students"%}
<div class="member-grid member-grid--grads">
  {% for person in block.people %}
    {% assign detail = nil %}
    {% if person.slug %}
      {% assign detail = site.people | where: "slug", person.slug | first %}
    {% endif %}
    <div class="member-card member-card--compact">
      <div class="member-photo">
        {% if person.website %}
          <a href="{{ person.website }}" target="_blank" rel="noopener">
            <img src="{{ person.img | relative_url }}" alt="{{ person.name }}">
          </a>
        {% else %}
          <img src="{{ person.img | relative_url }}" alt="{{ person.name }}">
        {% endif %}
      </div>
      <div class="member-info">
        <div class="member-name">
          {% if person.website %}
            <a href="{{ person.website }}" target="_blank" rel="noopener">{{ person.name }}</a>
          {% else %}
            {{ person.name }}
          {% endif %}
        </div>
        <div class="member-links">
          {% if person.website %}
            <a class="btn" href="{{ person.website }}" target="_blank" rel="noopener"><span class="lang-en">Website</span><span class="lang-ko">웹사이트</span></a>
          {% endif %}
          {% if detail %}
            <a class="btn" href="{{ detail.url | relative_url }}"><span class="lang-en">More info</span><span class="lang-ko">자세히 보기</span></a>
          {% endif %}
        </div>
      </div>
    </div>
  {% endfor %}
</div>

{% when "undergraduate researchers"%}
<div class="member-grid member-grid--grads">
  {% for person in block.people %}
    {% assign detail = nil %}
    {% if person.slug %}
      {% assign detail = site.people | where: "slug", person.slug | first %}
    {% endif %}
    <div class="member-card member-card--compact">
      <div class="member-photo">
        {% if person.website %}
          <a href="{{ person.website }}" target="_blank" rel="noopener">
            <img src="{{ person.img | relative_url }}" alt="{{ person.name }}">
          </a>
        {% else %}
          <img src="{{ person.img | relative_url }}" alt="{{ person.name }}">
        {% endif %}
      </div>
      <div class="member-info">
        <div class="member-name">
          {% if person.website %}
            <a href="{{ person.website }}" target="_blank" rel="noopener">{{ person.name }}</a>
          {% else %}
            {{ person.name }}
          {% endif %}
        </div>
        <div class="member-links">
          {% if person.website %}
            <a class="btn" href="{{ person.website }}" target="_blank" rel="noopener"><span class="lang-en">Website</span><span class="lang-ko">웹사이트</span></a>
          {% endif %}
          {% if detail %}
            <a class="btn" href="{{ detail.url | relative_url }}"><span class="lang-en">More info</span><span class="lang-ko">자세히 보기</span></a>
          {% endif %}
        </div>
      </div>
    </div>
  {% endfor %}
</div>

{% else %}
<div class="member-grid">
  {% for person in block.people %}
    {% assign detail = nil %}
    {% if person.slug %}
      {% assign detail = site.people | where: "slug", person.slug | first %}
    {% endif %}
    <div class="member-card">
      <div class="member-photo">
        {% if person.website %}
          <a href="{{ person.website }}" target="_blank" rel="noopener">
            <img src="{{ person.img | relative_url }}" alt="{{ person.name }}">
          </a>
        {% else %}
          <img src="{{ person.img | relative_url }}" alt="{{ person.name }}">
        {% endif %}
      </div>
      <div class="member-info">
        <div class="member-name">
          {% if person.website %}
            <a href="{{ person.website }}" target="_blank" rel="noopener">{{ person.name }}</a>
          {% else %}
            {{ person.name }}
          {% endif %}
        </div>
        {% if person.role %}<div class="member-role">{{ person.role }}</div>{% endif %}
        {% if person.affiliation %}<div class="member-affiliation">{{ person.affiliation }}</div>{% endif %}
        {% if person.office %}<div class="member-office"><span class="label"><span class="lang-en">Office:</span><span class="lang-ko">연구실:</span></span> {{ person.office }}</div>{% endif %}
        {% if person.phone %}<div class="member-phone"><span class="label"><span class="lang-en">Phone:</span><span class="lang-ko">전화:</span></span> {{ person.phone }}</div>{% endif %}
        {% if person.email %}<div class="member-email"><span class="label"><span class="lang-en">Email:</span><span class="lang-ko">이메일:</span></span> {{ person.email }}</div>{% endif %}
        <div class="member-links">
          {% if person.website %}<a href="{{ person.website }}" target="_blank" rel="noopener"><span class="lang-en">Website</span><span class="lang-ko">웹사이트</span></a>{% endif %}
          {% if person.linkedin %}<a href="{{ person.linkedin }}" target="_blank" rel="noopener">LinkedIn</a>{% endif %}
          {% if person.scholar %}<a href="{{ person.scholar }}" target="_blank" rel="noopener">Scholar</a>{% endif %}
          {% if detail %}
            <a class="btn" href="{{ detail.url | relative_url }}"><span class="lang-en">More info</span><span class="lang-ko">자세히 보기</span></a>
          {% endif %}
        </div>
      </div>
    </div>
  {% endfor %}
</div>

{% endcase %}
{% endfor %}

{% assign teams = site.teams | sort: "year" | reverse %}
{% if teams.size > 0 %}
<h3 id="urp-excool-teams">URP / ExCool Teams</h3>
<p>
  In URP (Undergraduate Research Program) and ExCool, undergraduate students,
  graduate students, and faculty work together as one team on a research project.
</p>

{% assign teams_by_year = teams | group_by: "year" %}
{% for group in teams_by_year %}
<h4 class="team-year-heading">{{ group.name }}</h4>
<div class="team-grid">
  {% for team in group.items %}
  <a class="team-card" href="{{ team.url | relative_url }}">
    <span class="team-program">{{ team.program }}</span>
    <span class="team-title">{{ team.title }}</span>
    <span class="team-more"><span class="lang-en">Details</span><span class="lang-ko">자세히</span> &rarr;</span>
  </a>
  {% endfor %}
</div>
{% endfor %}
{% endif %}
