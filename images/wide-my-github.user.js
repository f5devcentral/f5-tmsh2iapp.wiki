// ==UserScript==
// @name          Wide My Github
// @namespace     http://userstyles.org
// @description	  Wide the hell out of GitHub!!!
// @author        s0undt3ch
// @homepage      https://userstyles.org/styles/97661
// @run-at        document-start
// @version       0.20141030020304
// ==/UserScript==
(function() {var css = "";
css += "@namespace url(http://www.w3.org/1999/xhtml);";
if (false || (document.domain == "github.com" || document.domain.substring(document.domain.indexOf(".github.com") + 1) == "github.com"))
	css += [
		".container {",
		"    width: 97% !important;",
		"  }",
		"  .pagehead {",
		"    margin-left: 40px !important;",
		"  }",
		"  .gh-header-back {",
		"    margin-left: 0px !important;",
		"  }",
		"  .container > .repository-content,",
		"  .container > .repo-container > .repository-content {",
		"    width: 96% !important;",
		"  }",
		"  .container > .with-full-navigation > .repository-content,",
		"  .pull-request-composer .discussion-topic {",
		"    width: 88% !important;",
		"  }",
		"  .column-main,",
		"  .repo-settings-content,",
		"  .settings-content,",
		"  .js-new-issue-form > .discussion-timeline-cols > .main {",
		"    width: 84% !important;",
		"  }",
		"  .new-discussion-timeline .discussion-timeline,",
		"  .timeline-new-comment {",
		"    width: 90% !important;",
		"    max-width: 100% !important;",
		"  }",
		"  .news {",
		"    width: 78% !important;",
		"  }",
		"  .list-group-item-meta .branch-name .css-truncate-target {",
		"    max-width: 100% !important;",
		"  }",
		"  #comments,",
		"  .comment-holder {",
		"    max-width: 1100px !important;",
		"  }"
	].join("\n");
if (false || (document.domain == "gist.github.com" || document.domain.substring(document.domain.indexOf(".gist.github.com") + 1) == "gist.github.com"))
	css += [
		".column {",
		"    width: 91% !important;",
		"  }",
		"  .file-contents {",
		"    width: 98% !important;",
		"  }",
		"  .gist-content {",
		"    width: 88% !important;",
		"  }"
	].join("\n");
if (typeof GM_addStyle != "undefined") {
	GM_addStyle(css);
} else if (typeof PRO_addStyle != "undefined") {
	PRO_addStyle(css);
} else if (typeof addStyle != "undefined") {
	addStyle(css);
} else {
	var node = document.createElement("style");
	node.type = "text/css";
	node.appendChild(document.createTextNode(css));
	var heads = document.getElementsByTagName("head");
	if (heads.length > 0) {
		heads[0].appendChild(node);
	} else {
		// no head yet, stick it whereever
		document.documentElement.appendChild(node);
	}
}
})();
