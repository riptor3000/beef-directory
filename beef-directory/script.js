<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN" "http://www.w3.org/TR/html4/strict.dtd">
<html>
<head>
  <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
  <meta http-equiv="Content-Style-Type" content="text/css">
  <title></title>
  <meta name="Generator" content="Cocoa HTML Writer">
  <meta name="CocoaVersion" content="2575.6">
  <style type="text/css">
    p.p1 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica}
    p.p2 {margin: 0.0px 0.0px 0.0px 0.0px; font: 12.0px Helvetica; min-height: 14.0px}
  </style>
</head>
<body>
<p class="p1">document.addEventListener('DOMContentLoaded', () =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">    </span>// Tab switching logic</p>
<p class="p1"><span class="Apple-converted-space">    </span>const findBeefTab = document.getElementById('find-beef-tab');</p>
<p class="p1"><span class="Apple-converted-space">    </span>const talkBeefTab = document.getElementById('talk-beef-tab');</p>
<p class="p1"><span class="Apple-converted-space">    </span>const findingBeefsSection = document.getElementById('finding-beefs');</p>
<p class="p1"><span class="Apple-converted-space">    </span>const talkinAboutBeefsSection = document.getElementById('talkin-about-beefs');</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>findBeefTab.addEventListener('click', () =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">        </span>findBeefTab.classList.add('active');</p>
<p class="p1"><span class="Apple-converted-space">        </span>talkBeefTab.classList.remove('active');</p>
<p class="p1"><span class="Apple-converted-space">        </span>findingBeefsSection.classList.add('active');</p>
<p class="p1"><span class="Apple-converted-space">        </span>talkinAboutBeefsSection.classList.remove('active');</p>
<p class="p1"><span class="Apple-converted-space">    </span>});</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>talkBeefTab.addEventListener('click', () =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">        </span>talkBeefTab.classList.add('active');</p>
<p class="p1"><span class="Apple-converted-space">        </span>findBeefTab.classList.remove('active');</p>
<p class="p1"><span class="Apple-converted-space">        </span>talkinAboutBeefsSection.classList.add('active');</p>
<p class="p1"><span class="Apple-converted-space">        </span>findingBeefsSection.classList.remove('active');</p>
<p class="p1"><span class="Apple-converted-space">        </span>fetchAndDisplayReports();</p>
<p class="p1"><span class="Apple-converted-space">    </span>});</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>// Popup modal logic</p>
<p class="p1"><span class="Apple-converted-space">    </span>const modal = document.getElementById('popup-modal');</p>
<p class="p1"><span class="Apple-converted-space">    </span>if (!localStorage.getItem('popupDismissed')) {</p>
<p class="p1"><span class="Apple-converted-space">        </span>setTimeout(() =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">            </span>modal.style.display = 'block';</p>
<p class="p1"><span class="Apple-converted-space">        </span>}, 15000);</p>
<p class="p1"><span class="Apple-converted-space">    </span>}</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>const dismissPopup = () =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">        </span>modal.style.display = 'none';</p>
<p class="p1"><span class="Apple-converted-space">        </span>localStorage.setItem('popupDismissed', 'true');</p>
<p class="p1"><span class="Apple-converted-space">    </span>};</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>document.getElementById('popup-yes').addEventListener('click', dismissPopup);</p>
<p class="p1"><span class="Apple-converted-space">    </span>document.getElementById('popup-no').addEventListener('click', dismissPopup);</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>// Form submission logic</p>
<p class="p1"><span class="Apple-converted-space">    </span>const beefReportForm = document.getElementById('beef-report-form');</p>
<p class="p1"><span class="Apple-converted-space">    </span>beefReportForm.addEventListener('submit', async (e) =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">        </span>e.preventDefault();</p>
<p class="p1"><span class="Apple-converted-space">        </span>const name = document.getElementById('reporter-name').value;</p>
<p class="p1"><span class="Apple-converted-space">        </span>const report = document.getElementById('beef-report').value;</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">        </span>try {</p>
<p class="p1"><span class="Apple-converted-space">            </span>const response = await fetch('/api/reports', {</p>
<p class="p1"><span class="Apple-converted-space">                </span>method: 'POST',</p>
<p class="p1"><span class="Apple-converted-space">                </span>headers: { 'Content-Type': 'application/json' },</p>
<p class="p1"><span class="Apple-converted-space">                </span>body: JSON.stringify({ name, report }),</p>
<p class="p1"><span class="Apple-converted-space">            </span>});</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">            </span>if (response.ok) {</p>
<p class="p1"><span class="Apple-converted-space">                </span>document.getElementById('reporter-name').value = '';</p>
<p class="p1"><span class="Apple-converted-space">                </span>document.getElementById('beef-report').value = '';</p>
<p class="p1"><span class="Apple-converted-space">                </span>fetchAndDisplayReports();</p>
<p class="p1"><span class="Apple-converted-space">            </span>} else {</p>
<p class="p1"><span class="Apple-converted-space">                </span>alert('Failed to submit report.');</p>
<p class="p1"><span class="Apple-converted-space">            </span>}</p>
<p class="p1"><span class="Apple-converted-space">        </span>} catch (error) {</p>
<p class="p1"><span class="Apple-converted-space">            </span>console.error('Error submitting report:', error);</p>
<p class="p1"><span class="Apple-converted-space">            </span>alert('An error occurred.');</p>
<p class="p1"><span class="Apple-converted-space">        </span>}</p>
<p class="p1"><span class="Apple-converted-space">    </span>});</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>// Fetch and display reports</p>
<p class="p1"><span class="Apple-converted-space">    </span>async function fetchAndDisplayReports() {</p>
<p class="p1"><span class="Apple-converted-space">        </span>try {</p>
<p class="p1"><span class="Apple-converted-space">            </span>const response = await fetch('/api/reports');</p>
<p class="p1"><span class="Apple-converted-space">            </span>const reports = await response.json();</p>
<p class="p1"><span class="Apple-converted-space">            </span>const reportsList = document.getElementById('reports-list');</p>
<p class="p1"><span class="Apple-converted-space">            </span>reportsList.innerHTML = '';</p>
<p class="p1"><span class="Apple-converted-space">            </span>reports.forEach(item =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">                </span>const reportDiv = document.createElement('div');</p>
<p class="p1"><span class="Apple-converted-space">                </span>reportDiv.className = 'report';</p>
<p class="p1"><span class="Apple-converted-space">                </span>reportDiv.innerHTML = `&lt;strong&gt;${item.name}:&lt;/strong&gt;&lt;p&gt;${item.report}&lt;/p&gt;`;</p>
<p class="p1"><span class="Apple-converted-space">                </span>reportsList.appendChild(reportDiv);</p>
<p class="p1"><span class="Apple-converted-space">            </span>});</p>
<p class="p1"><span class="Apple-converted-space">        </span>} catch (error) {</p>
<p class="p1"><span class="Apple-converted-space">            </span>console.error('Error fetching reports:', error);</p>
<p class="p1"><span class="Apple-converted-space">        </span>}</p>
<p class="p1"><span class="Apple-converted-space">    </span>}</p>
<p class="p1">});</p>
<p class="p2"><br></p>
<p class="p1">// Google Maps Logic</p>
<p class="p1">let map;</p>
<p class="p1">let markers = [];</p>
<p class="p1">const locations = [</p>
<p class="p1"><span class="Apple-converted-space">    </span>{ name: "Bella's Roast Beef", coords: { lat: 42.72, lng: -71.11 } },</p>
<p class="p1"><span class="Apple-converted-space">    </span>{ name: "Harrison's Roast Beef", coords: { lat: 42.68, lng: -71.12 } },</p>
<p class="p1"><span class="Apple-converted-space">    </span>{ name: "Londi's", coords: { lat: 42.54, lng: -70.98 } },</p>
<p class="p1"><span class="Apple-converted-space">    </span>{ name: "Anthony's", coords: { lat: 42.52, lng: -71.09 } }</p>
<p class="p1">];</p>
<p class="p2"><br></p>
<p class="p1">function initMap() {</p>
<p class="p1"><span class="Apple-converted-space">    </span>const massachusetts = { lat: 42.3601, lng: -71.0589 };</p>
<p class="p1"><span class="Apple-converted-space">    </span>map = new google.maps.Map(document.getElementById("map"), {</p>
<p class="p1"><span class="Apple-converted-space">        </span>zoom: 9,</p>
<p class="p1"><span class="Apple-converted-space">        </span>center: massachusetts,</p>
<p class="p1"><span class="Apple-converted-space">    </span>});</p>
<p class="p1">}</p>
<p class="p2"><br></p>
<p class="p1">document.getElementById('show-beefs-btn').addEventListener('click', () =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">    </span>const locationsList = document.getElementById('locations-list');</p>
<p class="p1"><span class="Apple-converted-space">    </span>locationsList.innerHTML = ''; // Clear previous list</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>// Clear existing markers</p>
<p class="p1"><span class="Apple-converted-space">    </span>markers.forEach(marker =&gt; marker.setMap(null));</p>
<p class="p1"><span class="Apple-converted-space">    </span>markers = [];</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>locations.forEach(location =&gt; {</p>
<p class="p1"><span class="Apple-converted-space">        </span>// Add marker to map</p>
<p class="p1"><span class="Apple-converted-space">        </span>const marker = new google.maps.Marker({</p>
<p class="p1"><span class="Apple-converted-space">            </span>position: location.coords,</p>
<p class="p1"><span class="Apple-converted-space">            </span>map: map,</p>
<p class="p1"><span class="Apple-converted-space">            </span>title: location.name</p>
<p class="p1"><span class="Apple-converted-space">        </span>});</p>
<p class="p1"><span class="Apple-converted-space">        </span>markers.push(marker);</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">        </span>// Add location to list</p>
<p class="p1"><span class="Apple-converted-space">        </span>const listItem = document.createElement('li');</p>
<p class="p1"><span class="Apple-converted-space">        </span>listItem.textContent = location.name;</p>
<p class="p1"><span class="Apple-converted-space">        </span>locationsList.appendChild(listItem);</p>
<p class="p1"><span class="Apple-converted-space">    </span>});</p>
<p class="p2"><br></p>
<p class="p1"><span class="Apple-converted-space">    </span>// Adjust map view to fit all markers</p>
<p class="p1"><span class="Apple-converted-space">    </span>const bounds = new google.maps.LatLngBounds();</p>
<p class="p1"><span class="Apple-converted-space">    </span>markers.forEach(marker =&gt; bounds.extend(marker.getPosition()));</p>
<p class="p1"><span class="Apple-converted-space">    </span>map.fitBounds(bounds);</p>
<p class="p1">});</p>
</body>
</html>
