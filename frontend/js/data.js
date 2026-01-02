// js/data.js (FINAL, COMPLETE VERSION)

// js/data.js (FINAL, COMPLETE VERSION - WITH IN-ARTICLE IMAGE)

const articlesData = [
    {
        id: 1,
        title: 'What Are Macronutrients? A Guide to Proteins, Fats, and Carbs',
        category: 'Nutrition',
        slug: "what-are-macronutrients-a-guide-to-proteins-fats-and-carbs",  
        image: 'assets/articles/article1/a1.png', // This is the main header image
        author: {
            name: 'Madugula Mahender',
            credentials: 'Nutritionist',
            bio: 'Certified in Nutrition & Health | Nutrition Consultant, Author, Analyst, and Global Product Manager with 12+ years of experience across diverse therapeutic areas. Known for integrating research, strategy, and wellness to deliver impactful health solutions. A published medical writer with peer-reviewed articles featured in reputed journals..',
            image: '../assets/about_page/autho.jpg' // Use a dedicated author image path
        },
        date: 'November 05, 2023',
        readTime: 7,
        summary: 'An essential guide to understanding the three core macronutrients—proteins, fats, and carbohydrates—and their vital role in our daily health.',
        tags: ['nutrition', 'macronutrients', 'health', 'diet', 'protein'],
        content: `
        <h2 id="introduction">Introduction:</h2>
            <p>Macronutrients are proteins, fats, and carbohydrates. They are essential for human life, and we take them daily from different food sources. As an example of micronutrients, the different food sources depend on the availability of food. As you know, different soils in the world have different fertility standards. <a href="https://www.medicalnewstoday.com/articles/what-are-macronutrients">micronutrients</a> requirements should be balanced and needed for daily life. So, we are exploring the importance of requirements and issues. </p>

            <h2 id="fats">Fats:</h2>
            <p>We will discuss the example of micronutrients. <a href="https://www.eufic.org/en/whats-in-food/article/facts-on-fats-dietary-fats-and-health"> Fats</a> are among the macronutrients; these fats we often hear about or read about are fats from different people. The energy is also generated from stored fats in the body; during fasting time, we all get energy from stored fats. Our bodies continuously generate new cells, so fats play an essential role in cell growth. Fats also control blood pressure; another important thing is that the gut absorbs the nutrients in the presence of fats. Fats are also needed for fat-soluble vitamins; stored fats are essential for energy production during fasting. </p>
            
            <!-- ====== NEW IN-ARTICLE IMAGE EXAMPLE ====== -->
            <figure class="article-image-container">
                <img src="assets/articles/article1/1.png" alt="A variety of healthy fats including avocado, nuts, olive oil, and salmon.">
                <figcaption>Sources of healthy fats like avocados, nuts, and fish are essential for cell growth and nutrient absorption.</figcaption>
            </figure>
            <!-- ========================================== -->

            <blockquote>"The excess overeating of fats leads to higher energy generation than excess carbohydrate consumption, so fat is stored in our body in high proportions."</blockquote>
            <p>While essential, it's important to be mindful of fat intake. Because they are energy-dense, excess consumption can lead to significant storage in the body.</p>

            <h2 id="protein">Protein:</h2>
            <p>Proteins are essential, and these are macronutrients; protein is precisely needed to build human tissue and other proteins; you know, <a href="https://www.nutrition.org.uk/nutritional-information/protein/">proteins</a> help the growth of the body and are also required for the repair of the bodily tissues; proteins are formed from the amino acids. In the part of examples of micronutrients, proteins are also included. Basically, amino acids are needed for the formation of protein. Some amino acids are essential, and some other amino acids are non-essential, so mixed amino acids help to form a protein; this protein plays different roles in bodily functions, in that 9 amino acids are essential amino acids, and the other 11 amino acids are non-essential amino acids. Some amino acids lack dietary requirements, so proteins cannot form. That relevant deficiency may lead to a required function, leading to disorder or disease. </p>
              <figure class="article-image-container">
                <img src="assets/articles/article1/1.1.png" alt="A variety of healthy fats including avocado, nuts, olive oil, and salmon.">
                <figcaption>Sources of healthy fats like avocados, nuts, and fish are essential for cell growth and nutrient absorption.</figcaption>
            </figure>
            <p>Proteins help provide basic cellular structural support and act as biochemical catalysts. They can also form hormones and enzymes. Protein formation requires amino acids, which cannot be formed without them. Another natural process in the body is cell death, and new cells need proteins to form. So, for cellular construction, cells need proteins.</p>

            <h2 id="carbohydrates">Carbohydrates:</h2>
            <p>Energy, sugars, calories, simple- absorb and complex called starch and fibres, fibre- gut health, fibre- fermented by bacteria, fibre -prevents chronic diseases,  
One of the examples of micronutrients is carbohydrates. Carbohydrates are essential for energy production in the body; without carbohydrates, the body cannot perform its functions. From carbohydrates, which produce energy in terms of calories, carbohydrates become sugars; sugars further divide into simple and complex sugars; simple sugars are easy to absorb and show immediate action; complex sugars are different from simple sugars, as the name given complex sugars are generally starch and fibres, as you know that fibres are perfect for the body, these are slow release in the body, but they cannot produce the energy. Still, these fibres are fermented by the gut-available bacteria in the colon. These fibres are beneficial in chronic diseases due to specific functions like cardiovascular and diabetic diseases, as well as in dietary supplements..</p>
  
<h2 id="Example">Example of Macronutrients Explained</h2>
 <figure class="article-image-container">
                <img src="assets/articles/article1/1.2.png" alt="A variety of healthy fats including avocado, nuts, olive oil, and salmon.">   
            </figure>
<p>Excess intake of carbohydrates contributes to weight gain and also to adverse health reactions. Sugar, which is taken from beverages, is most abundantly available and readily available. They are unsuitable for a healthy diet because soft drinks and sugar-related beverages cannot give early satiety, so excess intake and fast absorption cause health problems. When you consider taking solid items, it helps reduce early satiety and lessens sugar levels to maintain a glycemic index. Fruits, vegetables, whole grains, cereals, and legumes help us to have less sugar intake and be healthy.</p>
          
            <h2 id="the-importance-of-balancing">Balancing </h2>
            <p>Balancing macronutrients is healthy for the body. The examples of micronutrients are discussed. Macronutrients, such as fats, proteins, and carbohydrates, are essential to balance. When balanced, the macronutrients help reduce chronic disease and support bodily functions. Balancing macronutrients in our diet protects us from chronic diseases and helps reduce weight gain. For this lifestyle to be adopted, the perfect dietary intake idea is impacted; before changing the dietary plan, one needs to change the mindset and lifestyle accordingly.</p>
            <h2 id="Reference">References: </h2>
            <ul>
            <li>1.	Andrew LaPelusa, Ravi Kaushik, Physiology, Proteins, In StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing; 2024 Jan 2022 Nov 14, PMID: 32310450 Bookshelf ID: NBK555990.</li>
            <li>2.	Catherine J Field, Lindsay Robinson, Dietary Fats, Adv Nutr. 2019 Jul; 10(4): 722–724, Published online 2019 May 31. doi: 10.1093/advances/nmz052</li>
            <li>3.	R M van Dam, J C Seidell, Carbohydrate intake and obesity, Eur J Clin Nutr, 2007 Dec:61 Suppl 1:S75-99, doi: 10.1038/sj.ejcn.1602939.</li>
            <li>4.	Alicia L Carreiro, Jaapna Dhillon, The Macronutrients, Appetite, and Energy Intake, Annu Rev Nutr, 2016 Jul 17:36:73-103, doi: 10.1146/annurev-nutr-121415-112624.</li>
            <li>5.	Cynthia Cheng , Erin England, Nutrition: Macronutrients, FP Essent, 2024 Apr:539:7-12.</li>
        `
    },
    {
    id: 2,
    "title": "What Are Pure Micronutrients? Benefits, Sources & Examples",
    "category": "Micronutrients",
    slug: "what-are-pure-micronutrients-benefits-sources-and-examples",
    "image": "assets/articles/article2/a2.png",
    "author": {
        "name": "Dr Sampoorna.M",
        "credentials": "Pharm.D, Clinical Research Analyst",
        "bio": "A qualified Doctor of Pharmacy (Pharm.D) and Clinical Research Analyst, she is a published medical author and healthcare content expert with contributions to reputed journals. Passionate about evidence-based writing, she bridges science with communication through impactful content.",
        "image": "../assets/about_page/Sampoorna.jpg"
    },
    "date": "November 15, 2023",
    "readTime": 8,
    "summary": "Explore the vital role of micronutrients (vitamins and minerals) in your health, their sources, the risks of deficiency, and the importance of balanced intake.",
    "tags": ["micronutrients", "vitamins", "minerals", "nutrition", "deficiency"],
    "content": `
        <h2 id="introduction">Introduction</h2>
        <p>Micronutrients are different from macronutrients because macronutrients are proteins, fats, and carbohydrates. Humans will eat them in large quantities, providing energy in calories. Macronutrients contribute to the structural benefits and other functions. Whereas the micronutrients are in smaller amounts and humans will take them in smaller quantities in their diet, the source of micronutrients is vegetables and fruits. Micronutrients help to provide the metabolic function of vital functions in the body for different organs; both are required for smooth physiological functions, and a deficiency of any of them leads to disease or disorders.</p>
        
        <h2 id="about-micronutrients">About Micronutrients?</h2>
        <figure>
            <img src="assets/articles/article2/2.png" alt="Micronutrients like Vitamin C, Iron, and Zinc" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 1: Micronutrients like Vitamin C, Iron, and Zinc each play unique roles in maintaining your health and vitality.</figcaption>
        </figure>
        <p>Pure Micronutrients are further divided into two main categories: minerals and vitamins. These nutrients are essential for growth, disease or disorder prevention, and overall health and well-being. Vitamins are sourced from organic compounds produced by animals and plants and can be synthesised by Acid, air, and heat. On the other hand, minerals are sourced from inorganic sources like water or soil, absorbed by trees or eaten by animals and humans. These minerals and multivitamins are often depleted because of the unavailability in the diet or neglect by the individual. This depletion will cause the disease or disorder of the deficiency. For this reason, nutrients are needed in supplementation to replace depletion faster.</p>
        
        <h2 id="functions-of-vitamins">Functions of Vitamins</h2>
        <p>As discussed, vitamins are sourced from organic sources and are essential for cellular function and metabolism. These functions include energy production, enhanced immune function, and other vital bodily processes. A total of 13 different essential vitamins are available. Pure Micronutrients.</p>
        <figure>
            <img src="assets/articles/article2/2.1.png" alt="Pure micronutrients without artificial fillers" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 2: Pure micronutrients without artificial fillers or additives for proper metabolism.</figcaption>
        </figure>
        <p><strong>Vitamin A:</strong> Helps to improve vision and dermal health, immunity, and metabolic function.</p>
        <p><strong>Vitamin C:</strong> It is also an antioxidant that helps to repair tissues from oxidative stress. It is also vital for the absorption of Iron.</p>
        <p><strong>Vitamin D:</strong> This is also called the sunshine vitamin. It is obtained from UV B rays and other sources. It increases the calcium in the intestine and helps to improve immunity.</p>
        <p><strong>Vitamin E:</strong> It is another antioxidant that also enhances skin health and vitality.</p>
        <p><strong>Vitamin K:</strong> It is another coagulation factor with specialized properties that maintain bone metabolism.</p>
        <p>Vitamins are a B-Complex set of vitamins; these are more involved in cellular function to maintain and help the DNA function.</p>
        
        <h2 id="functions-of-minerals">The functions of Minerals</h2>
        <p>The pure micronutrients help to improve the metabolism. As discussed earlier, minerals are vital for cellular metabolic function. Then, after some essential minerals, I will discuss them here; please check. These minerals are all from inorganic sources, sourced from water and soil. We cannot get them directly; we get them from plant sources.</p>
        <p><strong>Calcium and phosphorus:</strong> These are essential for healthier teeth and bones.</p>
        <p><strong>Magnesium:</strong> Magnesium is another mineral that plays a vital role in approx. 300 enzymatic metabolic reactions and nerve, cellular, muscle, and nerve functions.</p>
        <p><strong>Iron:</strong> Iron is essential for them to produce haemoglobin; as you know, Iron carries oxygen.</p>
        <p><strong>Zinc:</strong> This zinc is essential for immunity support and faster wound healing and also helps in DNS synthesis.</p>
        
        <h2 id="origins-of-micronutrients">Origins of Micronutrients</h2>
        <p>A balanced diet helps your health; generally, we get it from vegetables, fruits, and dairy items, and fresh fruits and vegetables provide good micronutrients. Nutrient absorption decreases as age increases, but a healthy lifestyle can affect good nutrient absorption.</p>
        <ul>
            <li>Fresh vegetables and fresh fruits are good sources of vitamins, like Vitamin C and Vitamin A.</li>
            <li>Whole grains are available abundantly and are rich in Vitamin B-Complexes.</li>
            <li>Dairy products, like milk, are an essential source of calcium and vitamin D.</li>
            <li>Meat and seafood are rich in Vitamin B-Complexes, other minerals, and omega fatty acids like DHA.</li>
        </ul>
        
        <h2 id="micronutrient-deficiency">Micronutrient deficiency will lead to the disease or disorder</h2>
        <p>Iron is most important for producing the haemoglobin needed to treat anaemia; this anaemia weakens the body, leads to fatigue, and reduces immunity.</p>
        <p>Vitamin D3 will help us from weak bones and strengthen the bones.</p>
        <p>Thyroid problems will come from an imbalance of the Iodine and affect the metabolism.</p>
        <p>Vitamin A deficiency can impair immune function and vision.</p>
        <p>Vitamin A is another main vitamin that helps us improve immunity and vision problems.</p>
        <figure>
            <img src="assets/articles/article2/2.2.png" alt="Signs of micronutrient deficiency" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 3: Common signs of micronutrient deficiency include fatigue, hair loss, poor immunity, and delayed wound healing.</figcaption>
        </figure>
        
        <h2 id="balanced-intake">Intake of balanced Micronutrients</h2>
        <p>Balanced nutrition is a healthy sign of good health, but excess intake of nutrients leads to lethal effects; another thing is excess nutrients the body can send out through excretory systems; for example, hypervitaminosis, if vitamin D intake is higher, can lead to lethal effect, if you take Vitamin A higher amounts can leads to the liver damage and also skeletal bones abnormalities.</p>
        
        <h2 id="supplementation">In what way are micronutrients needed?</h2>
        <p>Supplementation is essential in case of nutritional deficiency because disease or disorder can happen due to some nutritional deficiencies; vitamin A deficiencies cause vision problems, vitamin D3 deficiency causes bone abnormalities, and calcium and phosphorus deficiencies cause bone mineral density imbalance, which may lead to osteoporosis or osteoclasts. Supplementation can be taken with the advice of healthcare professionals like doctors, dieticians, and nutritionists.</p>
        
        <h2 id="conclusion">Conclusion</h2>
        <p>Understanding and managing a healthy lifestyle of nutrient intake is crucial for adapting. For this, there needs to be some understanding of nutritional facts. Also, supplementation helps to replace the deficiency, not for continued consumption. Before taking supplementation, one needs to consult a nutritional expert, and for a healthy lifestyle and diet plan, one needs to consult a dietician or nutritionist.</p>

        <h2 id="references">References</h2>
        <ol style="font-size:0.9em; line-height:1.4;">
            <li>Adrian F Gombart, Adeline Pierre, A Review of Micronutrients and the Immune System–Working in Harmony to Reduce the Risk of Infection, Nutrients. 2020 Jan 16;12(1):236. doi: 10.3390/nu12010236</li>
            <li>Lindsay H. Allen, Ph.D. , Micronutrients — Assessment, Requirements, Deficiencies, and Interventions, N Engl J Med 2025;392:1006-1016, DOI: 10.1056/NEJMra2314150</li>
            <li>Adrian F Gombart , Adeline Pierre, A Review of Micronutrients and the Immune System-Working in Harmony to Reduce the Risk of Infection, Nutrient,  2020 Jan 16;12(1):236, doi: 10.3390/nu12010236.</li>
            <li>Tim J van den Broek, Bas H A Kremer, Marisa Marcondes Rezende, The impact of micronutrient status on health: correlation network analysis to understand the role of micronutrients in metabolic-inflammatory processes regulating homeostasis and phenotypic flexibility, Genes Nutr. 2017 Feb 8;12:5. doi: 10.1186/s12263-017-0553-7.</li>
            <li>Simone Passarelli, PhDa,d,† simoneapassarelli@gmail.com ∙ Christopher M Free, PhD</li>
        </ol>
    `
},
    {
    "id": 3,
    "title": "The Importance of Dietary Fibre and its Sources",
    "category": "Dietary Fibre",
    slug:"the-importance-of-dietary-fibre-and-its-sources",
    "image": "assets/articles/article3/a3.png",
    "author": {
        "name": "Madugula Mahender",
        "credentials": "Nutritionist",
        "bio": "Certified in Nutrition & Health | Nutrition Consultant, Author, Analyst, and Global Product Manager with 12+ years of experience across diverse therapeutic areas. Known for integrating research, strategy, and wellness to deliver impactful health solutions. A published medical writer with peer-reviewed articles featured in reputed journals.",
        "image": "../assets/about_page/autho.jpg"
    },
    "date": "November 20, 2023",
    "readTime": 7,
    "summary": "Learn about the crucial role of dietary fibre in digestion, weight management, and disease prevention. Discover the best sources of soluble and insoluble fibre to enhance your overall health.",
    "tags": ["dietary fibre", "nutrition", "digestion", "health", "weight management"],
    "content": `
        <h2 id="introduction">Introduction</h2>
        <p>Fibre is also a type of carbohydrate, and it supports overall health. Its role in overall health is crucial, particularly in the management of chronic diseases. We should know The Importance of dietary fibre and its sources. Dietary fibre is what we obtain from different plant sources, specifically from the indigestible parts of these sources. Our digestive system cannot break them down. As you know, Carbohydrates generally break down into smaller sugars that provide us with energy. 
        But <a href="https://www.steadfastnutrition.in/blogs/news/importance-of-dietary-fibre">fibres</a> cannot break down. These fibres move through the small intestine and large intestine without change. This fibre interacts with prebiotics and helps maintain digestive health. This fibre helps to reduce weight, and it also aids in mimicking the impact of chronic diseases.</p>
        <figure>
            <img src="assets/articles/article3/3.png" alt="A variety of fibre-rich foods" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 1: A healthy variety of fibre-rich foods that support digestion and overall well-being.</figcaption>
        </figure>
        
        <h2 id="understanding-dietary-fibre">Understanding Dietary Fibre</h2>
        <p><a href="https://www.dietitiankea.com/nutrition-wellness-blog/fiber-understanding-its-importance-in-our-diet">Dietary fibres</a> are those that are not digested by human digestive enzymes. To understand the Importance of dietary fibre and its sources. The sciences have developed concepts of the importance of fibres and their role.</p>
        <p><strong>Soluble Fibre:</strong> This type dissolves in water to form a gel-like material. It aids in reducing blood cholesterol and glucose levels. Examples include oats, beans, apples, citrus fruits, and barley.</p>
        <p><strong>Insoluble Fibre:</strong> This type does not dissolve in water and helps increase stool bulk in the colon. It promotes the smooth movement of stools, benefiting those with constipation or irregular bowel movements. Examples include whole wheat, wheat bran, beans, nuts, and various vegetables.</p>
        <figure>
            <img src="assets/articles/article3/3.1.png" alt="Diagram showing how fiber helps relieve constipation" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 2: Fiber intake helps relieve constipation by improving bowel movements and gut health.</figcaption>
        </figure>
        <p>Both types of fibre are essential for health, each serving distinct functions and offering unique benefits.</p>

        <h2 id="key-benefits-of-dietary-fibre">Key Benefits of Dietary Fibre</h2>
        <p>Daily consumption of fibre offers many advantages in managing health and preventing disease.</p>
        <ul>
            <li><strong>Digestive Health:</strong> Fibre increases stool bulk and softens stools, making them easier to pass and preventing constipation. It helps normalize bowel movements, which is crucial for expelling waste and toxins.</li>
            <li><strong>Cholesterol Reduction:</strong> Soluble fibre is proven to reduce LDL (bad) cholesterol levels, which can help lower the risk of heart disease.</li>
            <li><strong>Blood Sugar Control:</strong> Fibre, particularly soluble fibre, slows the absorption of glucose, helping to manage blood sugar levels. This is a significant advantage for managing diabetes.</li>
            <li><strong>Heart Health:</strong> A diet rich in fibre helps reduce the progression of coronary artery disease and other heart conditions.</li>
            <li><strong>Weight Management and Satiety:</strong> High-fibre foods are more filling than low-fibre foods, which helps control appetite and may contribute to <a href="https://www.healthshots.com/healthy-eating/nutrition/fibre/">weight management</a>. Fibre's ability to absorb water adds bulk to the diet, making you feel fuller for a longer period.</li>
            <li><strong>Cancer Prevention:</strong> Growing evidence suggests that a high-fibre diet helps reduce the risk of colorectal cancer. Some fibres are fermented in the colon, producing short-chain fatty acids that may protect against certain cancers.</li>
        </ul>
        <figure>
            <img src="assets/articles/article3/3.2.png" alt="Person feeling full and satisfied after a high-fiber meal" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 3: Dietary fiber promotes satiety, aiding in natural and sustainable weight loss.</figcaption>
        </figure>

        <h2 id="rich-sources-of-dietary-fibre">Rich Sources of Dietary Fibre</h2>
        <p>It's important to know where to get good sources of fibre for your dietary plan. Some examples include:</p>
        <ul>
            <li><strong>Fruits and Vegetables:</strong> Many fruits and vegetables are high in fibre, especially when consumed with the skin. Apples, bananas, oranges, strawberries, raspberries, artichokes, carrots, and broccoli are excellent choices.</li>
            <li><strong>Legumes:</strong> Beans, lentils, chickpeas, and peas are significant sources of both soluble and insoluble fibre.</li>
            <li><strong>Nuts and Seeds:</strong> Almonds, flaxseeds, chia seeds, and sunflower seeds add a crunchy, fibrous boost to your diet.</li>
            <li><strong>Whole Grains:</strong> Choose whole-grain products over refined ones. Options like whole-wheat bread, barley, quinoa, and oats are nutritious and high in fibre.</li>
            <li><strong>Tubers:</strong> Root vegetables like potatoes, sweet potatoes, and carrots provide a good amount of fibre, especially when eaten with their skins.</li>
        </ul>
        
        <h2 id="incorporating-fibre-into-your-diet">Incorporating Fibre into Your Diet</h2>
        <p>Here are some practical ways to increase your fibre intake:</p>
        <ul>
            <li><strong>Start with Breakfast:</strong> Begin your day with a high-fibre breakfast, such as a serving of high-fibre cereal (5-10 grams per serving) or a bowl of oatmeal topped with fruit.</li>
            <li><strong>Choose Whole Grains:</strong> Replace white rice, bread, and pasta with whole-grain alternatives. Try incorporating ancient grains like quinoa or freekeh into your meals.</li>
            <li><strong>Snack on Fibre:</strong> For snacks, choose raw vegetables, nuts, or fruit instead of processed options like chips or candy.</li>
            <li><strong>Add Beans and Legumes:</strong> Incorporate beans into your meals several times a week. They are a great addition to salads and soups, significantly increasing the fibre content.</li>
            <li><strong>Consider Fibre Supplements:</strong> If you struggle to get enough fibre from your diet, consult a nutritionist or dietitian for advice on supplements. However, obtaining fibre from whole foods is preferable as they provide a variety of fibres, vitamins, and minerals.</li>
        </ul>

        <h2 id="conclusion">Conclusion</h2>
        <p>The importance of dietary fibre extends far beyond preventing constipation. Making fibre a daily habit helps manage many diseases and contributes significantly to overall health and well-being.</p>

        <h2 id="references">References</h2>
        <ol style="font-size:0.9em; line-height:1.4;">
            <li>Thomas M. Barber, Stefan Kabisch, The Health Benefits of Dietary Fibre, Nutrients. 2020 Oct 21;12(10):3209. doi: 10.3390/nu12103209.</li>
            <li>James W Anderson, Pat Baird, Richard H Davis Jr, Health benefits of dietary fibre, Nutr Rev, 2009 Apr;67(4):188-205, doi: 10.1111/j.1753-4887.2009.00189.x.</li>
            <li>Ifrah Fatima, Imali Gamage, Reuben Joaquim Ricardo De Almeida, Current Understanding of Dietary Fibre and Its Role in Chronic Diseases, Mo Med. 2023 Sep-Oct;120(5):381–388.</li>
            <li>Nicola Veronese, Marco Solmi, Maria Gabriella Caruso, Dietary fiber and health outcomes: an umbrella review of systematic reviews and meta-analyses, Am J Clin Nutr, 2018 Mar 1;107(3):436-444, doi: 10.1093/ajcn/nqx082.</li>
            <li>William J Bulsiewicz, The Importance of Dietary Fiber for Metabolic Health, Am J Lifestyle Med, 2023 Apr 12;17(5):639-648, doi: 10.1177/15598276231167778. eCollection 2023 Sep-Oct.</li>
        </ol>
    `
},
   {
    "id": 4,
    "title": "Probiotics: Your Natural Ally for Gut and Overall Health",
    "category": "Probiotics",
    slug:"probiotics-your-natural-ally-for-gut-and-overall-health",
    "image": "assets/articles/article4/a4.png",
    "author": {
        "name": "Madugula Mahender",
        "credentials": "Nutritionist",
        "bio": "Certified in Nutrition & Health | Nutrition Consultant, Author, Analyst, and Global Product Manager with 12+ years of experience across diverse therapeutic areas. Known for integrating research, strategy, and wellness to deliver impactful health solutions. A published medical writer with peer-reviewed articles featured in reputed journals.",
        "image": "../assets/about_page/autho.jpg"
    },
    "date": "November 25, 2023",
    "readTime": 8,
    "summary": "Discover how probiotics, or 'good bacteria,' support digestion, boost immunity, improve mental well-being, and contribute to overall health. Learn about the best food sources and what to look for in a supplement.",
    "tags": ["probiotics", "gut health", "immunity", "fermented foods", "digestion"],
    "content": `
        <h2 id="introduction">Introduction</h2>
        <p>Probiotics are living microorganisms, often referred to as "good bacteria," that provide numerous health benefits when consumed in adequate amounts. They primarily live in your digestive tract and support your body’s ability to absorb nutrients and fight infection. Commonly found in <a href="https://www.sciencedirect.com/science/article/pii/S2161831325000481">fermented foods</a> like curd, yoghurt, kefir, and pickles, probiotics help maintain a healthy balance of gut flora.</p>
        <figure>
            <img src="assets/articles/article4/4.png" alt="Fermented foods rich in probiotics" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 1: Fermented foods are rich in probiotics that enhance gut flora and improve digestive health.</figcaption>
        </figure>
        <p>Recent studies have shown an increasing interest in probiotics for their antihypertensive effects, immunity-boosting properties, and their ability to support oral health, manage skin conditions, and regulate cholesterol levels. Well-known probiotic strains include Lactobacillus, Lactococcus, Streptococcus, and Bifidobacterium. But their role goes far beyond digestion—they're involved in a wide range of metabolic and immune functions.</p>

        <h2 id="gut-health-and-probiotics">Gut Health and Probiotics</h2>
        <p>Maintaining optimal gut health has become a significant focus in both medical and wellness communities. Probiotics play a vital role in preserving this balance. They help improve gut microbiota, which has a direct influence on overall health. A healthy gut microbiome can reduce the risk of various diseases, including:</p>
        <figure>
            <img src="assets/articles/article4/4.1.png" alt="Diagram showing causes of Irritable Bowel Syndrome (IBS)" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 2: IBS is a common gut disorder linked to stress, poor diet, and imbalanced gut microbiota.</figcaption>
        </figure>
        <ul>
            <li><a href="https://my.clevelandclinic.org/health/diseases/4342-irritable-bowel-syndrome-ibs">Irritable Bowel Syndrome (IBS)</a></li>
            <li>Inflammatory Bowel Disease (IBD)</li>
            <li>Clostridium difficile infections</li>
            <li>Colorectal cancer</li>
            <li>Constipation and diarrhoea</li>
        </ul>
        <p>In addition, probiotics enhance nutrient absorption and help break down complex food components. They support the lining of the gut, prevent leaky gut syndrome, and help regulate bowel movements, making them critical to digestive health.</p>

        <h2 id="understanding-probiotics-types">Understanding the Types of Probiotics</h2>
        <p>There are many different strains of probiotics, each with unique health benefits. Some are naturally found in the human body, while others are introduced through food or supplements. Here are some of the most researched strains:</p>
        <ol>
            <li><strong>Lactobacillus:</strong> The most common probiotic is found in yogurt and fermented foods. It’s helpful for diarrhea, improving lactose digestion, and boosting immunity.</li>
            <li><strong>Bifidobacterium:</strong> Naturally present in the intestines. Helps ease symptoms of IBS and supports immune function.</li>
            <li><strong>Saccharomyces boulardii:</strong> A yeast-based probiotic that supports gut health and fights diarrhea.</li>
            <li><strong>Streptococcus thermophilus:</strong> Often used in dairy fermentation. It improves lactose digestion and reduces inflammation.</li>
            <li><strong>Lactococcus lactis:</strong> Used in cheese production. It helps with digestion and has antibacterial properties.</li>
        </ol>
        <p>Each probiotic strain may work best for different individuals depending on their health condition, age, and overall gut flora balance.</p>

        <h2 id="prebiotics-vs-probiotics">Prebiotics vs. Probiotics: What’s the Difference?</h2>
        <p>While probiotics are live beneficial bacteria, prebiotics are the non-digestible fibres that feed these bacteria. Prebiotics include foods like garlic, onions, bananas, and oats. Together, they create a symbiotic relationship that improves gut flora and enhances digestion.</p>
        <p>Probiotics populate the gut, while prebiotics nourish and support their growth. This combined approach is effective for managing digestive disorders and improving the immune system.</p>

        <h2 id="health-benefits-of-probiotics">Health Benefits of Probiotics</h2>
        <p>Probiotics influence various functions in the body beyond digestion. Here are some proven health benefits:</p>
        <ol>
            <li><strong>Enhances Immunity:</strong> Probiotics stimulate the production of immune cells and increase IgA (Immunoglobulin A)—a crucial blood protein responsible for mucosal immunity.</li>
             <figure>
                <img src="assets/articles/article4/4.2.png" alt="Illustration of a strong immune system shield" style="width:100%; max-width:600px; margin:auto; display:block;">
                <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 3: A healthy gut is the foundation of a strong immune system, protecting the body from illness.</figcaption>
            </figure>
            <li><strong>Supports Heart Health:</strong> Certain probiotic strains reduce LDL (bad) cholesterol and help lower blood pressure by breaking down bile in the gut.</li>
            <li><strong>Improves Mental Well-being:</strong> Emerging research connects gut health with mental health. Probiotics can reduce symptoms of anxiety, stress, and depression by regulating the gut-brain axis.</li>
            <li><strong>Fights Allergies and Inflammation:</strong> Probiotics help modulate immune responses, reducing the risk of allergic reactions and chronic inflammation.</li>
            <li><strong>Promotes Healthy Skin:</strong> Conditions like eczema, acne, and rosacea may improve with probiotic therapy by reducing systemic inflammation and supporting detoxification through the gut.</li>
        </ol>

        <h2 id="sources-of-probiotics">Sources of Probiotics</h2>
        <p>Probiotics can be consumed through natural foods or dietary supplements. Here are the main sources:</p>
        <ol>
            <li><strong>Fermented Foods:</strong>
                <ul>
                    <li>Curd and Yogurt</li>
                    <li>Kimchi</li>
                    <li>Sauerkraut</li>
                    <li>Tempeh</li>
                    <li>Miso</li>
                    <li>Pickles (naturally fermented)</li>
                    <li>Kombucha</li>
                    <li>Buttermilk</li>
                </ul>
                <p>These foods are naturally rich in probiotics and also contain digestive enzymes.</p>
            </li>
            <li><strong>Supplements:</strong>
                <p>Available in the form of capsules, tablets, powders, and chewables. When choosing a supplement, look for:</p>
                <ul>
                    <li><strong>Colony Forming Units (CFUs):</strong> At least 1–10 billion CFUs per serving</li>
                    <li><strong>Multiple strains:</strong> A mix of Lactobacillus, Bifidobacterium, etc.</li>
                    <li><strong>Proper packaging:</strong> Dark bottles or blister packs to protect from heat and moisture</li>
                </ul>
                <p>Always consult a healthcare professional before starting any probiotic supplement, especially if you are immunocompromised or have a chronic illness.</p>
            </li>
        </ol>
        
        <h2 id="who-should-take-probiotics">Who Should Consider Taking Probiotics?</h2>
        <p>While probiotics are generally safe for most people, they are particularly beneficial for:</p>
        <ul>
            <li>People recovering from antibiotic therapy</li>
            <li>Individuals with IBS or IBD</li>
            <li>Those with frequent digestive discomfort</li>
            <li>People looking to boost their immunity naturally</li>
            <li>Women facing yeast infections or UTIs</li>
            <li>Patients on immunosuppressants (under medical guidance)</li>
        </ul>

        <h2 id="probiotics-and-long-term-health">Probiotics and Long-Term Health</h2>
        <p>Incorporating probiotics into your daily diet can be a long-term investment in your health. By maintaining a balanced microbiome, probiotics contribute to:</p>
        <ul>
            <li>Better digestion</li>
            <li>Stronger immunity</li>
            <li>Balanced metabolism</li>
            <li>Reduced risk of chronic disease</li>
        </ul>
        <p>However, consistency is key. Probiotic effects are not instant—regular intake is necessary to maintain results.</p>
        
        <h2 id="conclusion">Conclusion</h2>
        <p>Probiotics are a safe, natural, and effective way to support your health. From strengthening your immune system to improving digestion and even enhancing mental well-being, the power of these microscopic allies is immense.</p>
        <p>Whether through food or supplements, incorporating probiotics into your daily lifestyle can lead to noticeable improvements in gut health and overall wellness. As research continues to evolve, it’s clear that probiotics are more than a trend—they are a cornerstone of preventive healthcare.</p>

        <h2 id="references">References</h2>
        <ol style="font-size:0.9em; line-height:1.4;">
            <li>Natasha K Leeuwendaal , Catherine Stanton, Paul W O’Toole, Fermented Foods, Health and the Gut Microbiome, Nutrients. 2022 Apr 6;14(7):1527. doi: 10.3390/nu14071527</li>
            <li>Ping Zhang, Influence of Foods and Nutrition on the Gut Microbiome and Implications for Intestinal Health, Int J Mol Sci. 2022 Aug 24;23(17):9588. doi: 10.3390/ijms23179588</li>
            <li>Willem M de Vos, Herbert Tilg, Gut microbiome and health: mechanistic insights, Gut, 2022 May;71(5):1020-1032,  doi: 10.1136/gutjnl-2021-326789. Epub 2022 Feb.</li>
            <li>Ronald D Hills Jr, Benjamin A Pontefract, Gut Microbiome: Profound Implications for Diet and Disease, Nutrients. 2019 Jul 16;11(7):1613, doi: 10.3390/nu11071613.</li>
        </ol>
    `
},
{
    "id": 5,
    "title": "Antioxidants and Free Radicals: Why You Need Them for a Healthier Life",
    "category": "Antioxidants",
    slug:"antioxidants-and-free-radicals-why-you-need-them-for-a-healthier-life",
    "image": "assets/articles/article5/a5.png",
    "author": {
        "name": "Madugula Mahender",
        "credentials": "Nutritionist",
        "bio": "Certified in Nutrition & Health | Nutrition Consultant, Author, Analyst, and Global Product Manager with 12+ years of experience across diverse therapeutic areas. Known for integrating research, strategy, and wellness to deliver impactful health solutions. A published medical writer with peer-reviewed articles featured in reputed journals.",
        "image": "../assets/about_page/autho.jpg"
    },
    "date": "November 28, 2023",
    "readTime": 7,
    "summary": "Understand the battle between antioxidants and free radicals in your body. Learn how antioxidants protect against cellular damage, aging, and chronic disease, and discover the best natural sources.",
    "tags": ["antioxidants", "free radicals", "oxidative stress", "health", "nutrition"],
    "content": `
        <h2 id="introduction">Introduction: The Power of Antioxidants</h2>
        <p>Every day, our body is under attack—not from visible enemies, but from invisible ones called free radicals. These molecules cause cellular damage, ageing, and even chronic diseases like diabetes, hypertension, and cancer. To combat these harmful effects, our body relies on potent compounds called <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8347950/">antioxidants.</a></p>
        <p>Antioxidants neutralize free radicals effectively in our cells. While our body naturally produces some antioxidants, we often need additional ones from external sources, such as fresh fruits, vegetables, and dietary supplements, to maintain a healthy balance.</p>

        <h2 id="understanding-free-radicals">Understanding Free Radicals and Their Effects</h2>
        <p>Free radicals are produced due to improper metabolism, a process that occurs during metabolic processes in the body. Our body balances the <a href="https://www.eatthis.com/antioxidant-rich-fruits-vegetables/">Antioxidants and free radicals.</a> Free radicals are produced in different ways. Such as pollution, smoking, UV exposure, and unhealthy diets.</p>
        <figure>
            <img src="assets/articles/article5/5.png" alt="Environmental factors triggering oxidative stress" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 1: Environmental factors like pollution and UV radiation are key triggers for oxidative stress, accelerating aging and cellular damage.</figcaption>
        </figure>
        <p>But did you know free radicals aren't all bad? In small amounts, they help our immune system defend against infections. The problem arises when there's an imbalance, with too many free radicals and not enough antioxidants to control them. This state, known as oxidative stress, is the root cause of many chronic and degenerative diseases.</p>

        <h2 id="why-are-antioxidants-important">Why Are Antioxidants Important?</h2>
        <p>Individuals with diabetes, hypertension, and many other chronic diseases often have higher levels of oxidative stress. This means their bodies generate more free radicals, increasing their need for antioxidants.</p>
        <figure>
            <img src="assets/articles/article5/5.1.png" alt="Diagram showing DNA damage from oxidative stress" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 2: Oxidative stress can cause DNA damage, leading to mutations and chronic diseases like cancer and neurodegeneration.</figcaption>
        </figure>
        <p>Free radicals can damage:</p>
        <ul>
            <li>DNA</li>
            <li>Cell membranes</li>
            <li>Mitochondria (the energy factories of our cells)</li>
            <li>Vital organs</li>
        </ul>
        <p>The cumulative effect of this damage contributes to ageing and systemic diseases. A regular intake of antioxidants helps reduce this damage, slow the ageing process, and protect long-term health.</p>

        <h2 id="top-natural-sources-of-antioxidants">Top Natural Sources of Antioxidants</h2>
        <figure>
            <img src="assets/articles/article5/5.2.png" alt="A variety of antioxidant-rich foods" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 3: A diet rich in natural antioxidants helps neutralize free radicals and protect the body from oxidative stress.</figcaption>
        </figure>
        <ol>
            <li><strong>Blueberries:</strong> Among all berries, blueberries are considered one of the richest in <a href="https://www.ncbi.nlm.nih.gov/books/NBK541064/">antioxidants.</a> They are high in anthocyanins, which support brain health, reduce inflammation, and fight oxidative stress.</li>
            <li><strong>Dark Chocolate:</strong> High-quality dark chocolate (with 70% or more cocoa) is packed with antioxidants, particularly flavonoids, which can help reduce inflammation.</li>
            <li><strong>Artichokes:</strong> Artichokes are highly nutritious and rich in antioxidants. Boiling or steaming them can even increase their antioxidant content. They are known to support liver function and digestive health.</li>
            <li><strong>Astaxanthin:</strong> Often found in marine life like salmon and krill, astaxanthin is considered one of the most potent natural antioxidants with a very high ORAC (Oxygen Radical Absorbance Capacity) value.</li>
        </ol>

        <h2 id="essential-antioxidant-nutrients">Essential Antioxidant Nutrients and Supplements</h2>
        <p><strong> Vitamin C:</strong> Known for boosting immunity, Vitamin C is a powerful antioxidant available in supplements and abundant in citrus fruits.</p>
        <p><strong> Vitamin E:</strong> A fat-soluble antioxidant, Vitamin E protects cell membranes and skin health. It is found primarily in spinach, seeds, nuts, and other fruits and vegetables.</p>
        <p><strong> Coenzyme Q10 (CoQ10):</strong> CoQ10 plays a crucial role in producing cellular energy and acts as a potent antioxidant. Its levels naturally decrease with age but can be found in red meat, oily fish, and some nuts and vegetables.</p>
        <p><strong> Glutathione:</strong> Often called the "master antioxidant," glutathione is produced by our body and is central to detoxification and immune defense. However, stress, poor diet, and age can deplete its levels.</p>
        <p><strong> Minerals with Antioxidant Properties:</strong></p>
        <ul>
            <li>Zinc</li>
            <li>Selenium</li>
            <li>Manganese</li>
        </ul>
        <p>These minerals help support the body's own antioxidant enzymes and play key roles in immune function and inflammation control.</p>

        <h2 id="daily-antioxidant-intake">Daily Antioxidant Intake: Are You Getting Enough?</h2>
        <p>Ask yourself: Are you consuming enough antioxidants daily to combat oxidative stress? Most people don't realise that free radical damage builds silently over time, often showing symptoms only after significant damage has occurred, such as memory loss, chronic fatigue, or disease onset. Consuming fresh, antioxidant-rich foods now is an investment in your long-term health.</p>

        <h2 id="conclusion">Conclusion: Fight Oxidative Stress Before It Fights You</h2>
        <p>We cannot entirely avoid free radicals, as they are produced during normal metabolic processes and through exposure to unavoidable environmental factors. However, we can minimize their harmful effects by:</p>
        <ul>
            <li>Eating fresh fruits and vegetables daily.</li>
            <li>Including nuts, seeds, and whole grains in our diet.</li>
            <li>Choosing natural supplements if needed, under professional guidance.</li>
            <li>Getting fresh air, regular exercise, and adequate sleep.</li>
        </ul>
        <p>Remember, your body is your most important asset. Protect it with a powerful shield of antioxidants to age gracefully and stay disease-free.</p>
        
        <h2 id="references">References</h2>
        <ol style="font-size:0.9em; line-height:1.4;">
            <li>Syed Saqib Ali, Haseeb Ahsan, Mohammad Khalid Zia, Understanding oxidants and antioxidants: Classical team with new players, J Food Biochem, 2020 Mar;44(3):e13145, doi: 10.1111/jfbc. 13145. Epub 2020 Jan 20.</li>
            <li>Bahare Salehi, Miquel Martorell, Jack L Arbiser, Antioxidants: Positive or Negative Actors?, Biomolecules. 2018 Oct 25;8(4):124. doi: 10.3390/biom8040124.</li>
            <li>William L. Stone; Tram Pham; Shamim S. Mohiuddin.Biochemistry, Antioxidants, <a href="https://www.ncbi.nlm.nih.gov/books/NBK541064/">https://www.ncbi.nlm.nih.gov/books/NBK541064/.</a></li>
            <li>İlhami Gulcin, Antioxidants: a comprehensive review, Arch Toxicol, 2025 May;99(5):1893-1997, doi: 10.1007/s00204-025-03997-2. Epub 2025 Apr 15.</li>
            <li>Jolanta Flieger, Wojciech Flieger, Antioxidants: Classification, Natural Sources, Activity/Capacity Measurements, and Usefulness for the Synthesis of Nanoparticles, Materials (Basel). 2021 Jul 25;14(15):4135. doi: 10.3390/ma14154135.</li>
        </ol>
    `
},
{
    "id": 6,
    "title": "Difference Between Natural and Added Sugar: What You Need to Know",
    "category": "Sugar",
    slug:"difference-between-natural-and-added-sugar-what-you-need-to-know",
    "image": "assets/articles/article6/a6.png",
    "author": {
        "name": "Madugula Mahender",
        "credentials": "Nutritionist",
        "bio": "Certified in Nutrition & Health | Nutrition Consultant, Author, Analyst, and Global Product Manager with 12+ years of experience across diverse therapeutic areas. Known for integrating research, strategy, and wellness to deliver impactful health solutions. A published medical writer with peer-reviewed articles featured in reputed journals.",
        "image": "../assets/about_page/autho.jpg"
    },
    "date": "December 1, 2023",
    "readTime": 8,
    "summary": "Learn the critical difference between natural sugars in whole foods and added sugars in processed items. This guide explores their impact on health, reveals hidden sources, and offers practical tips to reduce your intake.",
    "tags": ["sugar", "natural sugar", "added sugar", "nutrition", "diabetes", "health"],
    "content": `
        <h2 id="introduction">Introduction: The Sweet Life</h2>
        <p>Everybody loves sweets. But while a sweet life is desirable, a body high in sugar is not. Without sugar, our organs cannot function, as they require it for fuel. However, the problem begins when we consume it in excess. High sugar intake increases the risk of diabetes, cardiovascular disorders, and other chronic diseases. Let's explore the difference between natural and added sugars and how to manage our intake for better health.</p>
        <figure>
            <img src="assets/articles/article6/6.png" alt="Comparison of natural sugars in fruits and added sugars in processed foods" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 1: Natural sugars occur in whole foods like fruits and milk, while added sugars are introduced during processing—know the difference for better health.</figcaption>
        </figure>
        
        <h2 id="natural-vs-added-sugar">The Difference Between Natural and Added Sugars</h2>
        <p>It's crucial to understand the distinction between natural and added sugars. Natural sugars are found in whole foods like fruits and vegetables, where they are accompanied by fibre, water, vitamins, and minerals. This package slows down their absorption and provides nutritional benefits.</p>
        <p>Added sugars, on the other hand, are sugars and syrups put in foods during processing or preparation. They are found in soft drinks, cakes, candies, and many processed foods. These sugars provide calories with little to no nutritional value and are absorbed quickly, leading to rapid spikes in blood glucose.</p>
        <figure>
            <img src="assets/articles/article6/6.1.png" alt="Fruits and dairy products containing natural sugars and nutrients" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 2: Natural sugars in fruits and dairy come with fibre, vitamins, and minerals, making them a nutritious part of your diet.</figcaption>
        </figure>
        <p>Studies suggest that consuming natural sugars from whole fruits does not have the same negative impact on weight and oxidative stress as added sugars. Added sugars contribute to the formation of Advanced Glycation End-products (AGEs), which are linked to aging and disease. For better health, always opt for natural, fresh sources over processed ones.</p>
        
        <h2 id="sugar-impact-on-health">The Health Impact of Excess Sugar</h2>
        <p>While our body needs sugar, overconsumption slowly damages our organs. A consistently high sugar intake can harm the heart, brain, blood vessels, and pancreas, leading to obesity and metabolic disorders. Many people are unaware of their high sugar consumption until they develop prediabetes or diabetes.</p>
        <p>The good news is that lifestyle and dietary modifications can often prevent or manage diabetes. However, many of us know this but still rely on medication. Medication is necessary when lifestyle changes are not enough, but it's important to remember that diabetes can cause slow, progressive damage to the body if not controlled.</p>

        <h2 id="where-sugar-hides">Where Sugar Hides: Common Culprits</h2>
        <p>Added sugars are often hidden in foods to enhance flavor or mask other tastes. It's easy to consume them without realizing it. Be mindful of these common sources:</p>
        <figure>
            <img src="assets/articles/article6/6.2.png" alt="Food label showing different names for hidden sugar" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 3: Watch out! Added sugars often hide under names like corn syrup, sucrose, and maltose in packaged foods.</figcaption>
        </figure>
        <ul>
            <li><strong>Sauces and Condiments:</strong> Ketchup, barbecue sauce, and salad dressings are often packed with sugar.</li>
            <li><strong>Protein Bars:</strong> Marketed as healthy, many protein bars contain high amounts of added sugar to improve taste.</li>
            <li><strong>Coffee Creamers and Non-Dairy Milks:</strong> Flavored versions can contain significant amounts of sugar.</li>
            <li><strong>Preserved Fruits and Jams:</strong> Sugar is used for preservation and to add extra sweetness.</li>
            <li><strong>Nut Butters:</strong> Some brands add sugar to improve texture and flavor. Look for "natural" varieties with no added sugar.</li>
            <li><strong>Packaged Drinks:</strong> Sodas, sports drinks, and even some fruit juices contain enormous amounts of added sugar.</li>
        </ul>

        <h2 id="daily-sugar-limits">Daily Added Sugar Limits</h2>
        <p>The American Heart Association (AHA) recommends the following daily limits for added sugars, which are absorbed much faster and are more harmful than natural sugars from whole foods:</p>
        <table style="width:100%; border-collapse: collapse; margin-top: 1em; text-align: left;">
            <tr style="background-color:rgb(23, 19, 19);">
                <th style="padding: 8px; border: 1px solid #ddd;"></th>
                <th style="padding: 8px; border: 1px solid #ddd;">Grams</th>
                <th style="padding: 8px; border: 1px solid #ddd;">Teaspoons</th>
                <th style="padding: 8px; border: 1px solid #ddd;">Calories</th>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #ddd;"><strong>Men</strong></td>
                <td style="padding: 8px; border: 1px solid #ddd;">36g</td>
                <td style="padding: 8px; border: 1px solid #ddd;">9</td>
                <td style="padding: 8px; border: 1px solid #ddd;">150</td>
            </tr>
            <tr>
                <td style="padding: 8px; border: 1px solid #ddd;"><strong>Women</strong></td>
                <td style="padding: 8px; border: 1px solid #ddd;">25g</td>
                <td style="padding: 8px; border: 1px solid #ddd;">6</td>
                <td style="padding: 8px; border: 1px solid #ddd;">100</td>
            </tr>
        </table>

        <h2 id="tips-to-minimize-sugar">Tips to Minimize Sugar Consumption</h2>
        <p>Reducing sugar intake can be challenging, but it's essential for long-term health. One helpful concept is the use of Low and No-Calorie Sweeteners (LNCS) as a temporary bridge to reduce reliance on sugar, especially in beverages. However, the best approach involves building sustainable habits.</p>
        <figure>
            <img src="assets/articles/article6/6.3.png" alt="Person choosing water over sugary drinks" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 4: Minimizing added sugar intake helps control weight, reduce diabetes risk, and improve overall well-being.</figcaption>
        </figure>
        <ul>
            <li><strong>Read Labels:</strong> Become aware of hidden sugars by reading nutrition labels on packaged foods.</li>
            <li><strong>Drink Water:</strong> Replace sugary drinks with water, herbal tea, or sparkling water.</li>
            <li><strong>Choose Whole Foods:</strong> Prioritize whole fruits over fruit juices and packaged snacks.</li>
            <li><strong>Cook at Home:</strong> Preparing your own meals gives you full control over the ingredients.</li>
            <li><strong>Manage Cravings:</strong> Practice emotional control and find healthy alternatives when sugar cravings strike.</li>
        </ul>

        <h2 id="conclusion">Conclusion</h2>
        <p>Minimizing your intake of added sugar is a powerful habit for long-term health. By being mindful of food labels, prioritizing whole foods, and making conscious choices, you can protect your body from the harmful effects of excess sugar. Rely on natural sources for sweetness and stay hydrated with water to build a foundation for a healthier life.</p>

        <h2 id="references">References</h2>
        <ol style="font-size:0.9em; line-height:1.4;">
            <li>Kerri M Gillespie, Eva Kemps, Melanie J White, The Impact of Free Sugar on Human Health—A Narrative Review, Nutrients. 2023 Feb 10;15(4):889. doi: 10.3390/nu15040889</li>
            <li>Clara R Freeman 1, Amna Zehra 1, Veronica Ramirez, Impact of sugar on the body, brain, and behaviour, Front Biosci (Landmark Ed), 2018 Jun 1;23(12):2255-2266, doi: 10.2741/4704.</li>
            <li>Tamaeh Monteiro-Alfredo, Beatriz Caramelo, Distinct Impact of Natural Sugars from Fruit Juices and Added Sugars on Caloric Intake, Body Weight, Glycaemia, Oxidative Stress and Glycation in Diabetic Rats, Nutrients, 2021 Aug 25;13(9):2956, doi: 10.3390/nu13092956.</li>
            <li>MD Anderson Cancer Center. (n.d.). How many grams of added sugar should you have per day?. Retrieved from <a href="https://www.mdanderson.org/cancerwise/how-many-grams-of-added-sugar-should-you-have-per-day.h00-159623379.html">https://www.mdanderson.org/cancerwise/how-many-grams-of-added-sugar-should-you-have-per-day.h00-159623379.html</a></li>
            <li>Hope Warshaw, Steven V Edelman, Practical Strategies to Help Reduce Added Sugars Consumption to Support Glycemic and Weight Management Goals, Clin Diabetes,2021 Jan;39(1):45-56, doi: 10.2337/cd20-0034.</li>
            <li>Rina Ruolin Yan, Chi Bun Chan, Current WHO recommendation to reduce free sugar intake from all sources to below 10% of daily energy intake for supporting overall health is not well supported by available evidence, Am J Clin Nutr, 2022 Jul 6;116(1):15-39, doi: 10.1093/ajcn/nqac084.</li>
        </ol>
    `
},
{
    "id": 7,
    "title": "What Foods Have Trans Fat – And Why You Should Avoid Them",
    "category": "Fats",
    slug:"what-foods-have-trans-fat-and-why-you-should-avoid-them",
    "image": "assets/articles/article7/a7.png",
    "author": {
        "name": "Madugula Mahender",
        "credentials": "Nutritionist",
        "bio": "Certified in Nutrition & Health | Nutrition Consultant, Author, Analyst, and Global Product Manager with 12+ years of experience across diverse therapeutic areas. Known for integrating research, strategy, and wellness to deliver impactful health solutions. A published medical writer with peer-reviewed articles featured in reputed journals.",
        "image": "../assets/about_page/autho.jpg"
    },
    "date": "November 25, 2023",
    "readTime": 9,
    "summary": "Understand the dangers of trans fats, the role of saturated fats, and the benefits of unsaturated fats. Learn how to identify different fats in your food to protect your cardiovascular health.",
    "tags": ["trans fat", "saturated fat", "unsaturated fat", "cholesterol", "heart health"],
    "content": `
        <h2 id="trans-fats">Trans Fats</h2>
        <p>We need to understand fats. What Foods Have Trans Fat? Trans fats are dangerous to health. <a href="https://pubmed.ncbi.nlm.nih.gov/31782488/">Trans fats</a> can be produced through manufacturing in industries and are also available through natural processes, albeit in smaller quantities. Industrially processed oils are not healthy. They are prepared with vegetable oils and processed with hydrogen. This process is called the hydrogenation process.</p>
        <figure>
            <img src="assets/articles/article7/7.png" alt="Illustration showing the link between trans fats and heart disease risk" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 1: Illustration showing the link between trans fats and increased heart disease risk due to cholesterol imbalance.</figcaption>
        </figure>
        <pYou know, trans fats are unhealthy. The natural process of trans fats is somewhat beneficial but not entirely healthy; however, they are generally considered healthy. Where will we get them? We get them from milk and animal sources. You know trans fats cause increased LDLs and decreased HDL levels, and because of this, there is an increased risk of high cholesterol. These increased trans fats in the body are responsible for diabetes, cardiovascular disorders, strokes, etc.</p>
        <p>The World Health Organisation aims to eradicate trans fats in our diets. Because it shows many complications in overall health. WHO is making recommendations, and awareness has been raised with guidelines. The fact is that many countries have issued local guidelines on <a href"https://pubmed.ncbi.nlm.nih.gov/19345947/">trans-fat usage.</a> Therefore, many countries, along with their health authorities, are required to implement quick action plans to protect public health. What Foods Have Trans Fat? Even some natural trans fats are also available, and they are not dangerous to health.</p>
        <p>A significant amount of research has been conducted on trans fats and their proven impact on health. The hydrogenation process is the key source of trans fats... People widely use trans fats because they are a low-cost option. Several items we buy outside contain trans fats, but we weren't aware of their severity. The reason is that we didn't go through the label package instructions. </p>
        <p>A lot of health problems arise with the usage of trans fats, like obesity, diabetes, cardiovascular disorders, dementia, Alzheimer's, etc. These trans fats damage cellular organelles and cause inflammation and atherosclerosis in the vascular area. Trans fats alter the metabolic functions of the ulnar level organelles. They are widely available.</p>
        <h3>Examples of Foods with Trans Fats:</h3>
        <ul>
            <li>Street foods like fried chicken, noodles, and onion rings.</li>
            <li>Bakery items like doughnuts, pastries, and cookies.</li>
            <li>Salty chips, high-sugar energy bars, and frozen food items.</li>
        </ul>
        <p>Before dining or purchasing, kindly check the packaged labels on food items, as they will be labelled with information about various kinds of fats.</p>
        
        <h2 id="saturated-fats">Saturated Fats</h2>
        <p>This saturated fat originates from two sources: animal-based and plant-based sources. When we observe the chemical structure, we can observe some differences between saturated and unsaturated fats.  They do not have double bonds in their chemical structure. Mostly, we will get them from natural sources. 
        At room temperature, they will become a solid state. Available in butter, cheese, and red meat, all of which are animal-based. Coconut oils and palm oils are available from plant sources. If an individual has higher levels of saturated fats (SFA), it can lead to dyslipidaemia and other <a href="https://pubmed.ncbi.nlm.nih.gov/34649831/">cardiovascular disorders.</a> Identified that high usage of SFA can increase LDL levels.</p>
        <p>Red Meat has a high availability of saturated fats, especially when it is available from beef and pork. Dairy items also come from animal sources. Dairy items are widely available to us, including items like cheese and butter. We will obtain them from natural sources without further modification of saturated fats. Other sources also include plant-based items, such as coconut oil and palm oil. I am aware that eggs are rich in nutrients, and egg yolk, in particular, is a good natural source of saturated fats. 
        Any sources of saturated fat are needed for proper metabolic functions.</p>
        <p><a href="https://pubmed.ncbi.nlm.nih.gov/37419252/#:~:text=Results%3A%20Mean%20daily%20intake%20of,the%20remaining%20foods%20(41.6%25).">Saturated fats(SF)</a> are found in dairy items, and young adults obtain them from saturated fats (SF) in meat. Consumption of saturated fats depends on age, demographic areas and cultural differences.</p>
        
        <h3>Reality on Saturated Fats</h3>
        <p>Overconsumption of a single source of <a href="https://pubmed.ncbi.nlm.nih.gov/15321792/#:~:text=To%20date%2C%20no%20lower%20safe,debate%20on%20dietary%20saturated%20fat.">saturated fat</a> is not ideal. The body requires multiple types of fats for optimal metabolic functions. If you lower your fat intake and automatically increase carbohydrates, it can lead to a dietary imbalance, potentially causing weight gain and an imbalance in LDL and HDL levels.</p>
        <figure>
            <img src="assets/articles/article7/7.1.png" alt="HDL and LDL cholesterol roles in heart health" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 2: HDL supports heart health by clearing excess cholesterol, while LDL contributes to plaque buildup — balance is key.</figcaption>
        </figure>
        <p>A strategic approach of consuming different types of fats can positively impact overall health. While many researchers suggest saturated fats contribute to cardiovascular problems, a balanced intake from multiple sources can help mitigate adverse events. The right kinds of saturated fats can help adjust both LDL and HDL levels. Overconsumption, particularly of the wrong types, can cause problems, including weight gain and fat deposition.</p>
        <figure>
            <img src="assets/articles/article7/7.2.png" alt="Graphic showing unhealthy fats clogging arteries" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 3: A graphic showing unhealthy fats and their connection to clogged arteries and heart disease.</figcaption>
        </figure>

        <h3>Concern and Selection of Saturated Fats</h3>
        <p>When buying packaged items, observe the labelling. The nutritional information will mention the percentage of saturated and unsaturated fats. It is important to reduce the intake of saturated fats from industrially processed food items.</p>
        
        <h2 id="unsaturated-fats">Unsaturated Fats</h2>
        <p>Along with saturated fats, unsaturated fats are also essential for our health. These unsaturated fats have one or multiple double bonds in their chemical structure. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9953405/#:~:text=Diet%20can%20influence%20human%20health,markers%20associated%20with%20certain%20diseases.">Unsaturated fats</a> are good for health. As discussed, saturated fats do not contain double bonds in their structure. They are stable at room temperature. For health reasons, we need saturated fats and unsaturated fats.  Another use of polyunsaturated fats is that they reduce tissue inflammation </p>
        <p>There are two main kinds of unsaturated fats:</p>
        <ol>
            <li><strong>Monounsaturated fats (MUFAs):</strong> "Mono" means one, so these fats have one double bond in their chemical structure. They are found in olive oil and avocados and are considered heart-healthy as they can help reduce bad cholesterol.</li>
            <li><strong>Polyunsaturated fats (PUFAs):</strong> "Poly" means many, so these fats have multiple double bonds. They include essential fatty acids like omega-3 and omega-6. Fish, especially salmon, is a good source of omega-3s, while soybean oil is rich in omega-6s.</li>
        </ol>

        <h2 id="references">References</h2>
        <ol style="font-size:0.9em; line-height:1.4;">
            <li>Antwi-Boasiako Oteng, Sander Kersten, Mechanisms of Action of trans Fatty Acids, Adv Nutr, 2020 May 1;11(3):697-708. doi: 10.1093/advances/nmz125.</li>
            <li>Edwina A Wambogo , Nicholas Ansai, Dairy, Meat, Seafood, and Plant Sources of Saturated Fat: United States, Ages Two Years and Over, 2017-2020, J Nutr, 2023 Sep;153(9):2689-2698, doi: 10.1016/j.tjnut.2023.06.040. Epub 2023 Jul 5.</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/?term=Maki+KC&cauthor_id=34649831">Kevin C Maki</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/?term=Dicklin+MR&cauthor_id=34649831">Mary R Dicklin</a>, Saturated fats and cardiovascular health: Current evidence and controversies, J Clin Lipidol, 2021 Nov-Dec;15(6):765-772. doi: 10.1016/j.jacl.2021.09.049. Epub 2021 Oct 1.</li>
            <li>J Bruce German, Cora J Dillard, Saturated fats: what dietary intake?, Am J Clin Nutr, 2004 Sep;80(3):550-9, doi: 10.1093/ajcn/80.3.550.</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/?term=%22Coniglio%20S%22%5BAuthor%5D">Salvatore Coniglio</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/?term=%22Shumskaya%20M%22%5BAuthor%5D">Maria Shumskaya</a>, Unsaturated Fatty Acids and Their Immunomodulatory Properties, Biology (Basel). 2023 Feb 9;12(2):279. doi: 10.3390/biology12020279.</li>
        </ol>
    `
},
{
    "id": 8,
    "title": "Understanding Gluten: Composition, Benefits, and Gluten Intolerance Explained",
    "category": "Gluten",
    slug:"understanding-gluten-composition-benefits-and-gluten-intolerance-explained",
    "image": "assets/articles/article8/a8.png",
    "author": {
        "name": "Madugula Mahender",
        "credentials": "Nutritionist",
        "bio": "Certified in Nutrition & Health | Nutrition Consultant, Author, Analyst, and Global Product Manager with 12+ years of experience across diverse therapeutic areas. Known for integrating research, strategy, and wellness to deliver impactful health solutions. A published medical writer with peer-reviewed articles featured in reputed journals.",
        "image": "../assets/about_page/autho.jpg"
    },
    "date": "November 28, 2023",
    "readTime": 8,
    "summary": "Delve into the science of gluten, its key proteins (gliadin and glutenin), and its role in food. Understand the differences between celiac disease and non-celiac gluten sensitivity, and learn who truly benefits from a gluten-free diet.",
    "tags": ["gluten", "celiac disease", "gluten intolerance", "nutrition", "wheat"],
    "content": `
        <h2 id="introduction">Introduction</h2>
        <p>Gluten has become one of the most widely discussed food ingredients in nutrition and health. While it is an essential component of many staple foods, it has also been associated with health problems like celiac disease and gluten sensitivity. This article explores the science, function, and dietary implications of gluten, enabling readers to make informed food choices.</p>
        <figure>
            <img src="assets/articles/article8/8.png" alt="Image of wheat representing gluten" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 1: Image of wheat representing gluten, a protein found in grains like wheat, barley, and rye.</figcaption>
        </figure>

        <h2 id="what-is-gluten">What is Gluten?</h2>
        <p>Gluten is a complex protein naturally found in grains, including wheat, barley, and rye. It consists of two primary protein fractions—<a href="https://pubmed.ncbi.nlm.nih.gov/28244676/">glutenin and gliadin.</a> When flour is mixed with water, these proteins interact to form a sticky, elastic network known as gluten. When we understand gluten, this network gives dough its unique stretchability and allows it to trap gases, enabling bread and other baked goods to rise and hold their structure</p>
        <p>Wheat is a primary dietary staple across many countries, making gluten a widespread component of the daily diet. Grains like barley and rye are also commonly consumed in different forms, contributing to the desirable texture in foods like:</p>
        <ul>
            <li>Pasta</li>
            <li>Pizzas</li>
            <li>Pastries</li>
        </ul>

        <h3 id="why-is-gluten-essential">Why is Gluten Essential in Food?</h3>
        <p>In the food industry, gluten is highly valued for its unique properties:</p>
        <ul>
            <li>It provides elasticity and a satisfying chewiness to baked goods.</li>
            <li>It gives structure to dough, which is essential for fermentation.</li>
            <li>It has good water retention, keeping products moist.</li>
            <li>It creates the ideal nutritional structure in pasta, pizzas, and pastries.</li>
        </ul>
        <p>In essence, without gluten, many of our favorite baked items would not have their familiar structure or texture.</p>
        
        <h2 id="breaking-down-gluten">Breaking Down Gluten: Gliadin and Glutenin</h2>
        <p>Gluten is not a single protein but a combination of two major proteins—gliadin and glutenin—each offering specific characteristics essential to dough performance.</p>
        
        <h3>1. Glutenin – The Strength Provider</h3>
        <p>Glutenin gives dough its elastic nature. When mixed with water, glutenin helps form long molecular chains that enable the dough to stretch without breaking, contributing to the strength and chewiness of bread.</p>
        <figure>
            <img src="assets/articles/article8/8.1.png" alt="Gluten giving dough its stretch and strength" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 2: Gluten gives dough its stretch and strength, creating the perfect texture for breads and baked goods.</figcaption>
        </figure>
        <p>There are two types of glutenin based on molecular weight:</p>
        <ul>
            <li><strong>High Molecular Weight (HMW) Glutenin:</strong> Responsible for providing firm dough and better bread volume.</li>
            <li><strong>Low Molecular Weight (LMW) Glutenin:</strong> Contributes to the extensibility of dough but has less impact on strength.</li>
        </ul>

        <h3>2. Gliadin – The Flow and Viscosity Element</h3>
        <p>Gliadin, the other main component, contributes to the dough's viscosity and extensibility. Its structure, rich in proline and glutamine, gives it a more flexible and flowable consistency. Gliadins have several subtypes (alpha, beta, omega) that influence how the dough responds to fermentation, impacting rise, softness, and shelf life.</p>
        
        <h2 id="health-implications">The Health Implications of Gluten</h2>
        
        <h3>1. Celiac Disease – An Autoimmune Disorder</h3>
        <p>Celiac disease is a chronic autoimmune condition where gluten stimulates an immune response that damages the lining of the small intestine. This damage leads to nutrient malabsorption and symptoms like:</p>
        <figure>
            <img src="assets/articles/article8/8.2.png" alt="Diagram showing how Celiac disease affects the small intestine" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 3: Celiac disease is a chronic autoimmune disorder where gluten triggers intestinal damage, leading to poor nutrient absorption.</figcaption>
        </figure>
        <ul>
            <li>Diarrhea</li>
            <li>Abdominal pain</li>
            <li>Bloating</li>
            <li>Fatigue</li>
            <li>Weight loss</li>
        </ul>
        <p>If untreated, it can lead to serious complications, including osteoporosis, infertility, and an increased risk of intestinal cancers. Currently, the only treatment is a lifelong, strict gluten-free diet, which allows the intestine to heal. <br>🧠 <a href="https://www.ncbi.nlm.nih.gov/books/NBK441900/" target="_blank" rel="noopener">Scientific Source: NCBI – Celiac Disease Overview</a></p>
        
        <h3>2. Non-Celiac Gluten Sensitivity (NCGS)</h3>
        <p>Some individuals experience gluten-related symptoms without having celiac disease or a wheat allergy. This condition is called non-celiac gluten sensitivity (NCGS), with symptoms that can include:</p>
        <ul>
            <li>Brain fog</li>
            <li>Bloating</li>
            <li>Joint pain</li>
            <li>Fatigue</li>
            <li>Headaches</li>
        </ul>
        <p>The mechanisms behind NCGS are not yet fully understood. Similar to celiac disease, the primary management strategy is a gluten-free diet. <br>📖 <a href="https://pubmed.ncbi.nlm.nih.gov/34068367/" target="_blank" rel="noopener">Clinical Reference: PubMed Study on NCGS</a></p>

        <h2 id="should-everyone-go-gluten-free">Should Everyone Go Gluten-Free?</h2>
        <p>Despite the growing trend, a gluten-free lifestyle is not necessary for everyone. Many gluten-free processed foods are:</p>
        <ul>
            <li>Lower in fibre.</li>
            <li>Higher in sugar or fat to compensate for texture.</li>
            <li>Less enriched with essential vitamins and minerals like iron and B vitamins.</li>
        </ul>
        <p>Therefore, individuals without a diagnosed gluten intolerance should not eliminate gluten without medical advice, as it may lead to nutritional deficiencies.</p>

        <h2 id="gluten-free-alternatives">Gluten-Free Alternatives</h2>
        <p>For those who must avoid gluten, several grains and starches are naturally gluten-free:</p>
        <ul>
            <li>Rice</li>
            <li>Quinoa & Millet</li>
            <li>Buckwheat</li>
            <li>Corn</li>
            <li>Amaranth & Sorghum</li>
            <li>Tapioca & Arrowroot</li>
            <li>Potato starch</li>
        </ul>
        
        <h2 id="conclusion">Conclusion: Is Gluten Good or Bad?</h2>
        <p>Understanding <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5866307/">Gluten helps to support health.</a> Gluten is not inherently harmful—it plays a significant role in food texture and structure, and is a good source of plant protein. For the majority of the population, gluten is safe and nutritious. Those who are individuals with a gluten sensitivity. Strictly speaking, of course, they are essential.</p>
        <p>Many food items are available accessible in the market, and many are accessible due to the increasing number of intolerance cases among people. If focused on balanced food selection, including consideration of gluten and its sensitivity, it helps promote good health and well-being.</p>

        <h2 id="references">References</h2>
        <ol style="font-size:0.9em; line-height:1.4;">
            <li>Jessica R Biesiekierski, What is gluten?, J Gastroenterol Hepatol, 2017 Mar:32 Suppl 1:78-81, doi: <a href="https://onlinelibrary.wiley.com/doi/10.1111/jgh.13703">10.1111/jgh.13703.</a>></li>
            <li>Faqir Muhammad Anjum, Moazzam Rafiq Khan, Wheat gluten: high molecular weight glutenin subunits--structure, genetics, and relation to dough elasticity, J Food Sci, 2007 Apr;72(3):R56-63, doi: 10.1111/j.1750-3841.2007.00292.x.</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/?term=Shimada+S&cauthor_id=30785904">Sunao Shimada</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/?term=Tanigawa+T&cauthor_id=30785904">Tetsuya Tanigawa</a>, Involvement of gliadin, a component of wheat gluten, in increased intestinal permeability leading to non-steroidal anti-inflammatory drug-induced small-intestinal damage, PLoS One, 2019 Feb 20;14(2):e0211436, doi: 10.1371/journal.pone.0211436.</li>
            <li>Xiuzhi Luo, Hui Yu, Determination of extensibility and toughness of wheat-flour dough based on bubbles blown by sheeted dough and airflow-3D imaging technique, Volume 113, September 2023, 103754,<a href="https://www.sciencedirect.com/science/article/abs/pii/S0733521023001273?via%3Dihub">https://doi.org/10.1016/j.jcs.2023.103754</a></li>
            <li>5.	Benjamin Niland 1,2, Brooks D Cash, Health Benefits and Adverse Effects of a Gluten-Free Diet in Non–Celiac Disease Patients, Gastroenterol Hepatol (N Y), PMCID: PMC5866307  PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/29606920/">29606920</a>, 2018 Feb;14(2):82–91.</li>
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/?term=C%C3%A1rdenas-Torres+FI&cauthor_id=34073654">Feliznando Isidro Cárdenas-Torres</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/?term=Cabrera-Ch%C3%A1vez+F&cauthor_id=34073654">Francisco Cabrera-Chávez</a>, Non-Celiac Gluten Sensitivity: An Update, Medicina (Kaunas), 2021 May 24;57(6):526, doi: 10.3390/medicina57060526.</li>
        </ol>
    `
},
{
    "id": 9,
    "title": "A Diet Based on Plant Sources: Understanding the Benefits",
    "category": "Plant-Based Diet",
    slug:"a-diet-based-on-plant-sources-understanding-the-benefits",
    "image": "assets/articles/article9/a9.png",
    "author": {
        "name": "Madugula Mahender",
        "credentials": "Nutritionist",
        "bio": "Certified in Nutrition & Health | Nutrition Consultant, Author, Analyst, and Global Product Manager with 12+ years of experience across diverse therapeutic areas. Known for integrating research, strategy, and wellness to deliver impactful health solutions. A published medical writer with peer-reviewed articles featured in reputed journals.",
        "image": "../assets/about_page/autho.jpg"
    },
    "date": "December 2, 2023",
    "readTime": 6,
    "summary": "Explore the differences between vegan, vegetarian, and non-vegetarian diets and uncover the significant health benefits of plant-based eating, including lower cholesterol, better blood pressure, and effective weight management.",
    "tags": ["plant-based", "vegan", "vegetarian", "nutrition", "health benefits", "diet"],
    "content": `
        <h2 id="introduction">Introduction</h2>
        <p>The food availability through vegetables is a key component of a plant-based diet. Despite having many sources of food available, based on their choices, they are classified into Plant-based, animal-based, and mixed diets. Based on food habits, it is categorised into different types. Vegans are primarily dependent on a plant-based diet, mostly eating vegetables but also including dairy products in their Diet. Non-vegetarians are those who have a habit of eating more meat. The non-vegetarians are also called omnivores, which means they eat both meat and vegetables.</p>
        
         <figure>
            <img src="assets/articles/article9/9.png" alt="Illustration of vegan diet benefits" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 1: Vegan diets are fully plant-based and linked to lower LDL cholesterol, blood pressure, and disease risk.</figcaption>
        </figure>
        <p>These food habits are divided based on some factors. They divide into religion, culture, and the cultivation of vegetables related to the geographical area of availability. And another thing is based on the person's choices. </p>

        <h2 id="vitamins-and-minerals">A bank of Vitamins and Minerals:</h2>
        <p>Plant-based diets are rich in sources of multivitamins and minerals. Of course, they contain other nutrients and proteins. Those who hate having the habit of being vegan mean they are entirely dependent on vegetables, and vegetarians have rich resources of multivitamins and minerals in their Diet. Compared to vegetarians, vegans have a rich availability of minerals and vitamins. Dairy and meat have very little. Vegetarians and vegans also obtain plant-based proteins, along with essential multivitamins and minerals.  </p>

        <h2 id="cholesterol-and-blood-pressure">Cholesterol and Blood Pressure</h2>
        <p><a href="https://www.medicalnewstoday.com/articles/325478">Vegetarians and vegans</a> should consume more vegetables in their diet. Vegetarians have more reliability on vegetables and less on dairy items. Vegetarians do not eat meat. Vegans rely heavily on vegetables, even if they do not consume dairy products. Non-vegetarians will have mixed items. </p>
        
 <figure>
            <img src="assets/articles/article9/9.1.png" alt="Illustration of vegetarian diet benefits" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 2: Vegetarian diets include vegetables and limited dairy, offering moderate benefits for heart and metabolic health.</figcaption>
        </figure>


        <p>Many studies have revealed that vegans and vegetarians have lower LDL cholesterol levels, a lower impact on blood pressure, and a reduced risk of cancer. Vegans are more likely to have less LDL cholesterol and less blood pressure risk compared with vegetarians. Because they slightly depend on animal sources of dairy products. There are higher chances of Cholesterol and blood pressure issues among those who have a habit of non-vegetarian food styles. </p>
        
       
        <figure>
            <img src="assets/articles/article9/9.2.png" alt="Illustration of non-vegetarian diet risks" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 3: Non-vegetarian diets with meat and dairy may raise LDL cholesterol and blood pressure, increasing health risks.</figcaption>
        </figure>

        <div style="overflow-x:auto;">
        <table style="width:100%; border-collapse: collapse; margin: 20px 0;">
            <thead>
                <tr style="background-color:#05b418;">
                    <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">Category</th>
                    <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">Diet</th>
                    <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">LDL-Cholesterol</th>
                    <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">Blood Pressure</th>
                    <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">Health Impact</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td style="padding: 12px; border: 1px solid #ddd;">Vegans</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">Depends on Vegetables</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">Low</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">Low</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">Lower risk of Heart Disease, Diabetes, and Cancer</td>
                </tr>
                <tr style="background-color:#05b418;">
                    <td style="padding: 12px; border: 1px solid #ddd;">Vegetarians</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">More on vegetables, less on dairy</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">Low</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">Low</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">Medium risk of Heart Disease, Diabetes, and Cancer</td>
                </tr>
                <tr>
                    <td style="padding: 12px; border: 1px solid #ddd;">Non-Vegetarians</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">Includes Meat, Dairy, and Vegetables</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">Higher</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">Higher</td>
                    <td style="padding: 12px; border: 1px solid #ddd;">Higher risk compared to Vegans and Vegetarians</td>
                </tr>
            </tbody>
        </table>
        </div>

        <h2 id="weight-management">Managing Weight with a Plant-Based Diet</h2>
        <p>Weight management is crucial for managing chronic diseases. Studies have revealed that the habit of a plant-based Diet helps us manage weight loss. Vegans can manage their BMI. However, non-vegetarians often struggle to manage weight loss. Even vegetarians, who occasionally depend on animal sources for food items, are also at risk of developing weight and long-term effects on diabetes and hypertension.  </p>
        <p>One of the studies revealed that 62-year-old people have Diabetes, More Cholesterol and hypertension. Suffering for a long time. Changes in dietary plan and behaviour made significant improvements in overall health. He adopted a diet with less sodium and adopted a plant-based Diet, which means vegan. After four months, important changes happen. The results show a reduction in HbA1c from 11% to 6% and Cholesterol from 280 mg/dL to 130 mg/dL. Reducing several medications means a reduced pill burden. </p>

        <h2 id="conclusion">Conclusion</h2>
        <p>These changes have been made because a plant-based diet is rich in multivitamins, minerals, antioxidants, Fibre, and protein. It effectively manages weight and reduces BMI levels—50% more chance of type-2 diabetes for vegetarians compared to vegans. Haemoglobin A1c was also reduced effectively. The Ornish study revealed that atherosclerosis is reduced by adopting a plant-based Diet. Reduced</p>
        
        <h2 id="references">References</h2>
        <ol style="font-size:0.9em; line-height:1.4;">
            <li><a href="https://pubmed.ncbi.nlm.nih.gov/?term=Key+TJ&cauthor_id=35934687">Timothy J Key</a>,<a href="https://pubmed.ncbi.nlm.nih.gov/?term=Papier+K&cauthor_id=35934687"> Keren Papier</a>, Plant-based diets and long-term health: findings from the EPIC-Oxford study, Proc Nutr Soc, 2022 May;81(2):190-198, doi: 10.1017/S0029665121003748.</li>
            <li>2.	Philip J tuso, MD; Mohamed h ismail, Nutritional Update for Physicians: Plant-Based Diets, Perm J 2013 Spring;17(2):61-66,<a href="https://www.thepermanentejournal.org/doi/10.7812/TPP/12-085"> https://doi.org/10.7812/TPP/12-085</a></li>
            <li>Medical News Today. (n.d.). How does a vegetarian diet affect the body? Retrieved from <a href="https://www.medicalnewstoday.com/articles/325478">https://www.medicalnewstoday.com/articles/325478</a></li>
            <li>Wikipedia. (n.d.). Vegetarianism. Retrieved from <a href="https://en.wikipedia.org/wiki/Vegetarianism">https://en.wikipedia.org/wiki/Vegetarianism</a></li>
        </ol>
    `
},
// Complete JavaScript object for the "Whole Foods Vs Processed Foods" article

{
    "id": 10,
    "title": "Whole Foods Vs Processed Foods: A Guide to Healthy Eating",
    "category": "Nutrition",
    slug:"whole-foods-vs-processed-foods-a-guide-to-healthy-eating",
    "image": "assets/articles/article10/10.png",
    "author": {
        "name": "Madugula Mahender",
        "credentials": "Nutritionist",
        "bio": "Certified in Nutrition & Health | Nutrition Consultant, Author, Analyst, and Global Product Manager with 12+ years of experience across diverse therapeutic areas. Known for integrating research, strategy, and wellness to deliver impactful health solutions. A published medical writer with peer-reviewed articles featured in reputed journals.",
        "image": "../assets/about_page/autho.jpg"
    },
    "date": "December 5, 2023",
    "readTime": 9,
    "summary": "Understand the crucial differences between whole, minimally processed, and ultra-processed foods. This guide explores their impact on health, how to identify them, and why choosing whole foods is key to preventing chronic diseases.",
    "tags": ["whole-foods", "processed-foods", "nutrition", "health-tips", "diet", "ultra-processed"],
    "content": `
        <h2 id="introduction">Introduction: Whole Foods are Natural Foods</h2>
        <p>The term 'whole foods' refers to foods that are natural and unprocessed. Increasing awareness of these kinds of foods can lead to a healthier life, highlighting the importance of understanding Whole Foods vs. Processed Foods. They are enriched with natural vitamins, minerals, and antioxidants. Regular consumption can contribute to our overall health. In our daily life, we often have natural vegetables and fruits at our dining table. They are excellent sources of vitamins and minerals. Green leafy vegetables, fresh fruits, and whole grains like rice and wheat are all considered whole foods.</p>
        
        <figure>
            <img src="assets/articles/article10/10.png" alt="A variety of fresh green leafy vegetables" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 1: Whole Foods from Green Leafy Vegetables for Energy, Immunity & Vitality.</figcaption>
        </figure>
        
        <p>Along with vegetables and grains from natural sources, meat can also be considered a whole food, as can fresh and naturally grown seafood, as well as country chickens. These kinds of foods also come under the category of whole foods. This type of food helps us by correcting a variety of nutritional deficiencies.</p>
        
        <figure>
            <img src="assets/articles/article10/10.1.png" alt="A balanced plate of food" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 2: Wholesome Nutrition on a Plate: A Balanced Blend of Vegetables, Grains, and Meats.</figcaption>
        </figure>

        <h2 id="processed-foods">Processed Foods Are Not Natural</h2>
        <p>Any natural food that changes its physical and chemical properties for a specific purpose is considered processed food. Numerous health effects are associated with the use of whole foods versus processed foods. When a food alters its natural properties for taste enhancement, colour improvement, and is made soft by adding other ingredients, it is called processed food. Processed foods are often created to increase the long shelf life of the food item, allowing it to be stored for later use, but this processing alters its original properties.</p>
        
        <figure>
            <img src="assets/articles/article10/10.2.png" alt="A comparison graphic between whole foods and processed foods" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 3: Processed Foods vs Whole Foods: Convenience vs Nutrition – Choose Wisely.</figcaption>
        </figure>
        
        <p>Sometimes sugar or salt is added for extended storage, which helps preserve the food items. These kinds of alterations cause a loss of the originality of the food items and a reduction in their nutritional value. Higher amounts of processed food are not suitable for health, often due to commercialisation and a lack of awareness about alternative natural food options. This consumption leads to obesity, diabetes, and other chronic diseases or disorders. A fast life and a busy schedule make us more likely to adopt processed foods.</p>

        <h2 id="key-differences">Key Differences: Ultra-Processed vs. Minimally Processed</h2>
        <h3>Ultra-processed foods</h3>
        <p>Ultra-processed foods are not healthy for us. They are highly commercialised and widely available in the market, often at a low cost. To protect originality and enhance taste, additives and artificial sweeteners are added. In this process, food items undergo industrial hydrogenation, as well as the addition of synthetic colourants. We are well known for our readily available cool drinks, packed cookies, and biscuits. These items contain more sugar, salt, and trans fats, which can impact the heart and increase the risk of diabetes, cancer, and other related disorders. Additionally, overall health becomes more susceptible to oxidative stress and weakened immunity.</p>
        
        <h3>Minimal processed foods</h3>
        <p>Completely processed foods differ from <a href="https://pubmed.ncbi.nlm.nih.gov/38386796/#:~:text=Abstract,of%20reproductive%20age%20(WRA).">minimally processed foods.</a> MPFs are generally safe and healthy. We cannot rely on completely unprocessed foods. For that reason, minimally processed food makes us more likely to eat it. By this concept, we can retain the nutritional benefits of the foods. If not, we can satisfy satiety by compromising the quality of the food. In this method, we clean the items using a steaming and pasteurisation process. Vegetables are cleaned with water and steam at lower temperatures. The fruits we eat are washed. 
        According to this concept, we can withhold certain nutritional items, such as multivitamins, minerals, and other antioxidants, from our diet. They cannot be destroyed at lower temperatures and are suitable for our health. This provides good satiety and higher fibre in minimally processed foods.  Sometimes additives are added, but they are minimal or unnecessary. These foods are sometimes not available as required; in some situations, they may not be convenient for consumption. It indirectly helps to protect against diabetes, cancer, and other chronic diseases. This helps promote a longer lifespan and supports a healthier lifestyle. </p>
        
        <h2 id="how-to-identify">How to Identify Processed Foods</h2>
        <p>There is a slight difference between processed foods, whole foods, and minimally processed Foods. Entire foods are entirely natural, but processed and minimally processed foods alter their originality for a purpose, such as taste enhancement, texture, or storage. </p>
        <ol>
            <li>Added Sugars</li>
            <li>Trans fats</li>
            <li>Fructose or lactose</li>
            <li>Added additives</li>
            <li>Artificial sweeteners</li>
            <li>Emulsifier</li>
            <li>Gelling agents</li>
            <li>Preservatives</li>
        </ol>
<p> NOVA is a system established to identify the difference between Whole, processed, <a href="https://pubmed.ncbi.nlm.nih.gov/30744710/">ultra-processed and minimally processed food.</a></p>
       
<ol>
<li>Provided by Nature, but with added cleaning, washing, and food containing potential ingredients such as sugar and salts. Industrial foods that are added with preservatives, artificial sweeteners </li>
<li>Natural fruits and vegetables, including Meat. Term storage of natural foods, Pasteurised milk, Bakery items, Cool drinks, Potential Street food, Artificial colourants </li>
<li>Good Minimum Average More </li>
<li>Enriched with nutrients. Retains good Nutrients. Loss of nutrients: Very low nutrients are linked to obesity, diabetes and other diseases </li>

</ol>

<h2 id="health-effects">Whole Foods and Their Effect</h2>

<p>There are fresh, leafy vegetables and fruits, as well as unprocessed whole foods. But how do you make changes in one's healthy habits? Life. Whole foods may be pro-vegetarian diets or omnivorous diets. These foods are excellent sources of <a href="https://pubmed.ncbi.nlm.nih.gov/39011855/">natural nutrients.</a> By using whole foods, potential health damage can be avoided. By transitioning from processed to whole foods, we can reap numerous health benefits. </p>
<p>In whole foods, both pro-vegetarian and Omnivorous foods are essential. One study revealed the effects of pro-vegetarian and omnivorous diets on health. Pro-vegetarian means a 70:30 ratio of plant-based and animal-based food. And Omnivorous means a 50:50 ratio of plant and animal-based foods. In this 4-week study, a greater reduction in diabetes and hypertension, as well as improved HDL levels, was observed in pro-vegetarians. Omnivorous is less developed compared with pro-vegetarian. </p>

<figure>
            <img src="assets/articles/article10/10.3.png" alt="A balanced omnivorous plate" style="width:100%; max-width:600px; margin:auto; display:block;">
            <figcaption style="text-align:center; font-style:italic; margin-top:8px;">Figure 4: Whole Food Power: A Balanced Omnivorous Diet for Complete Nutrition.</figcaption>
        </figure>


<h2 id="comparison">Food Processing Comparison</h2>
        <div style="overflow-x:auto;">
            <table style="width:100%; border-collapse: collapse; margin: 20px 0;">
                <thead>
                    <tr style="background-color:#05b418;">
                        <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">Category</th>
                        <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">Minimally Processed</th>
                        <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">Processed</th>
                        <th style="padding: 12px; border: 1px solid #ddd; text-align: left;">Ultra-Processed</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 12px; border: 1px solid #ddd;"><b>Whole Foods</b></td>
                        <td style="padding: 12px; border: 1px solid #ddd;">Provided by Nature, but cleaning and washing</td>
                        <td style="padding: 12px; border: 1px solid #ddd;">Food added with potential ingredients such as sugar, salts, etc.</td>
                        <td style="padding: 12px; border: 1px solid #ddd;">Industrial foods with preservatives, artificial sweeteners</td>
                    </tr>
                    <tr style="background-color:#05b418;">
                        <td style="padding: 12px; border: 1px solid #ddd;"><b>Natural fruits and vegetables, including Meat</b></td>
                        <td style="padding: 12px; border: 1px solid #ddd;">Long-term storage of natural foods, Pasteurised milk</td>
                        <td style="padding: 12px; border: 1px solid #ddd;">Bakery items</td>
                        <td style="padding: 12px; border: 1px solid #ddd;">Cool drinks, Potential Street food, Artificial colourants</td>
                    </tr>
                    <tr>
                        <td style="padding: 12px; border: 1px solid #ddd;"><b>Enriched with nutrients</b></td>
                        <td style="padding: 12px; border: 1px solid #ddd;">Retains good Nutrients</td>
                        <td style="padding: 12px; border: 1px solid #ddd;">Loss of nutrients</td>
                        <td style="padding: 12px; border: 1px solid #ddd;">Very low nutrients are linked to obesity, diabetes and other diseases</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <h2 id="health-effects">Whole Foods and Their Effect</h2>
        <p>There are fresh, leafy vegetables and fruits, as well as unprocessed whole foods. But how to make changes in the habit of a healthier life? Whole foods may be pro-vegetarian diets or omnivorous diets. This food is an excellent source of natural nutrients. Using whole foods can help avoid potential health damage. By transitioning from processed to whole foods, we can reap numerous health benefits. </p>
        <p>In whole foods <a href="https://pubmed.ncbi.nlm.nih.gov/39011855/">diets</a>, both pro-vegetarian and Omnivorous foods are essential. One study revealed the effects of pro-vegetarian and omnivorous diets on health. Pro-vegetarian means a 70:30 ratio of plant and animal-based food. And Omnivorous means a 50:50 ratio of plant and animal-based foods. In this 4-week study, a greater reduction in diabetes and hypertension, as well as improved HDL levels, was observed in pro-vegetarians. Omnivorous is less developed compared with pro-vegetarian. </p>

        

        <h2 id="references">References</h2>
        <ol style="font-size:0.9em; line-height:1.4;">
            <li>Monica K Esquivel, Nutrition Benefits and Considerations for Whole Foods Plant-Based Eating Patterns, Am J Lifestyle Med. 2022 Apr 22;16(3):284–290, PMCID: PMC9189583  PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/35706588/">35706588</a>, doi: 10.1177/15598276221075992.</li>
            <li>Tânia Gonçalves Albuquerque, Adriana Pavesi Arisseto Bragotto, Processed Food: Nutrition, Safety, and Public Health, Int J Environ Res Public Health. 2022, Dec 7;19(24):16410. doi: 10.3390/ijerph192416410, PMCID: PMC9778909  PMID: 36554295</li>
            <li>Zefeng Zhang , Sandra L Jackson, Relationship Between Ultra-Processed and Minimally Processed Food Intake and Cardiovascular Health Among US Women of Reproductive Age, J Womens Health (Larchmt), PMID: 38386796, PMCID: <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11289851/">PMC11289851</a>,  2024 May;33(5):613-623, doi: 10.1089/jwh.2023.0739. Epub 2024 Feb 21.</li>
            <li>Carlos A Monteiro, Geoffrey Cannon, Ultra-processed foods: what they are and how to identify them, Public Health Nutr, 2019 Apr;22(5):936-941, doi: 10.1017/S1368980018003762. Epub 2019 Feb 12, PMID: 30744710, PMCID:<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10260459/"> PMC10260459</a>,<ahref="https://www.cambridge.org/core/journals/public-health-nutrition/article/ultraprocessed-foods-what-they-are-and-how-to-identify-them/E6D744D714B1FF09D5BCA3E74D53A185"> DOI: 10.1017/S1368980018003762</a></li>
            <li>Rosilene V Ribeiro, Alistair M Senior, Rapid benefits in older age from transition to whole food diet regardless of protein source or fat to carbohydrate ratio: Arandomised control trial, PMID: 39011855, PMCID:<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11561649/"> PMC11561649</a>, Aging Cell, 2024 Nov;23(11):e14276, doi: 10.1111/acel.14276. Epub 2024 Jul 16.</li>
            <li>Andrew J McDermott 1, Mark B Stephens, Cost of eating: whole foods versus convenience foods in a low-income model, PMID: 20373171, Fam Med 2010 Apr;42(4):280-4.</li>
            <li>Sadie B Barr 1, Jonathan C Wright, Postprandial energy expenditure in whole-food and processed-food meals: implications for daily energy expenditure, PMC2897733  PMID: <a href="https://pubmed.ncbi.nlm.nih.gov/20613890/">20613890</a>, Food Nutr Res. 2010 Jul 2;54:10.3402/fnr.v54i0.5144. doi: 10.3402/fnr.v54i0.5144.</li>
            <li>8.	Filippa Juul, Georgeta Vaidean, Ultra-processed Foods and Cardiovascular Diseases: Potential Mechanisms of Action, PMID: 33942057, PMCID: PMC8483964,Adv Nutr,  2021 Oct 1;12(5):1673-1680, doi:  10.1093/advances/nmab049</li>
        </ol>
    `
},

];


// --- NEW: PRODUCT DATA ---


const productsData = [
    {
        id: "prod-01",
        name: "Vitamin B1 - Thiamine",
        category: "Capsules",
        image: "assets/products/VitaminB1.png",
        rating: 4.8,
        reviews: 124,
        isFeatured: true
    },
    {
        id: "prod-02",
        name: "Quercetin 100mg - 60 Veg Capsules",
        category: "Capsules",
        image: "assets/products/Quercetin.png",
        rating: 4.7,
        reviews: 89,
        isFeatured: false
    },
    {
        id: "prod-03",
        name: "Vitamin B6 (Pyridoxine) | 60 Veg Capsules",
        category: "Capsules",
        image: "assets/products/VitaminB6.png",
        rating: 4.7,
        reviews: 89,
        isFeatured: false
    },
    {
        id: "prod-04",
        name: "Vitamin C Amla Extract - 60 Veg Capsules",
        category: "Capsules",
        image: "assets/products/VitaminC.png",
        rating: 4.9,
        reviews: 150,
        isFeatured: true
    },
    {
        id: "prod-05",
        name: "Vitamin B12 Supplement with ALA, Folic Acid, D3",
        category: "Supplement",
        image: "assets/products/Inlife.png",
        rating: 4.7,
        reviews: 89,
        isFeatured: false
    },
    {
        id: "prod-06",
        name: "Vitamin D3 + Vitamin K2 as Mk7 | 60 Veg Tablets",
        category: "Tablets",
        image: "assets/products/Vitamin D3.png",
        rating: 4.8,
        reviews: 112,
        isFeatured: true
    },
    {
        id: "prod-07",
        name: "Evening Primrose Oil 1000mg - 60 Softgels",
        category: "Oil",
        image: "assets/products/Evening.png",
        rating: 4.6,
        reviews: 74,
        isFeatured: false
    },
];